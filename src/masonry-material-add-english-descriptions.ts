import { DataSource } from 'typeorm';
import { describeMasonryMaterialInEnglish } from './masonry-material/masonry-material-english-description';

interface MaterialRow {
  id: number;
  name: string;
  short_description: string | null;
}

async function addEnglishDescriptions() {
  const db = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  });
  await db.initialize();
  try {
    const filled = await db.transaction(async (manager) => {
      await manager.query(`
        ALTER TABLE masonry_material_services
        ADD COLUMN IF NOT EXISTS short_description_en VARCHAR(100)
      `);

      let lastId = 0;
      let updated = 0;
      for (;;) {
        const rows: MaterialRow[] = await manager.query(`
          SELECT id, name, short_description
          FROM masonry_material_services
          WHERE id > $1 AND short_description_en IS NULL AND status = 'published'
          ORDER BY id
          LIMIT 2000
        `, [lastId]);
        if (rows.length === 0) break;

        await manager.query(`
          UPDATE masonry_material_services AS material
          SET short_description_en = descriptions.description
          FROM unnest($1::int[], $2::text[]) AS descriptions(id, description)
          WHERE material.id = descriptions.id AND material.short_description_en IS NULL
        `, [
          rows.map(({ id }) => id),
          rows.map(({ name, short_description }) => describeMasonryMaterialInEnglish(name, short_description)),
        ]);
        lastId = rows[rows.length - 1].id;
        updated += rows.length;
      }

      await manager.query(`
        DO $migration$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_constraint
            WHERE conname = 'masonry_material_short_description_en_check'
              AND conrelid = 'masonry_material_services'::regclass
          ) THEN
            ALTER TABLE masonry_material_services
            ADD CONSTRAINT masonry_material_short_description_en_check CHECK (
              (status <> 'published' OR short_description_en IS NOT NULL)
              AND (
                short_description_en IS NULL OR (
                  char_length(short_description_en) BETWEEN 50 AND 100
                  AND short_description_en COLLATE "C" ~ '[A-Za-z]'
                  AND short_description_en COLLATE "C" !~ '[^A-Za-z0-9 ,.;:()''/-]'
                )
              )
            );
          END IF;
        END;
        $migration$;
      `);
      return updated;
    });
    console.log(`Английские описания заполнены у карточек: ${filled}.`);
  } finally {
    await db.destroy();
  }
}

void addEnglishDescriptions().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
