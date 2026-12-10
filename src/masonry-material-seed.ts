import { Faker, base, en } from '@faker-js/faker';
import { NestFactory } from '@nestjs/core';
import { DataSource, EntityManager } from 'typeorm';
import { AppModule } from './app.module';
import { generateMasonryMaterialCards, seedMediaKeys, type SeedCard } from './masonry-material-seed-catalog';
import { MasonryMaterialServiceEntity } from './masonry-material/entities/masonry-material-service.entity';
import { MasonryMaterialLikeEntity } from './masonry-material/entities/masonry-material-like.entity';
import { MasonryMaterialUserEntity } from './masonry-material/entities/masonry-material-user.entity';
import { MasonryMaterialMinioService } from './masonry-material/masonry-material-minio.service';

const DEFAULT_COUNT = 110_000;
const MAX_COUNT = 200_000;
const CARD_BATCH_SIZE = 1000;
const LIKE_BATCH_SIZE = 2500;

async function renameExistingCards(manager: EntityManager, batch: SeedCard[]): Promise<number> {
  const [{ count }] = await manager.query<{ count: number }[]>(
    `WITH renamed AS (
      UPDATE masonry_material_services AS material
      SET name = seed.new_name
      FROM unnest($1::text[], $2::text[], $3::text[], $4::text[])
        AS seed(old_name, new_name, image_url, video_url)
      WHERE material.name = seed.old_name
        AND material.image_url = seed.image_url
        AND material.video_url = seed.video_url
      RETURNING material.id
    )
    SELECT count(*)::int AS count FROM renamed`,
    [
      batch.map((card) => card.legacyName),
      batch.map((card) => card.name),
      batch.map((card) => card.imageUrl),
      batch.map((card) => card.videoUrl),
    ],
  );
  return count;
}

async function seed(): Promise<void> {
  const args = process.argv.slice(2);
  const renameOnly = args[0] === '--rename-existing';
  const limits = renameOnly ? args.slice(1) : args;
  const count = Number(limits[0] ?? DEFAULT_COUNT);
  if (limits.length > 1 || !Number.isSafeInteger(count) || count < 1 || count > MAX_COUNT) {
    throw new Error(`Укажите целое число карточек от 1 до ${MAX_COUNT}.`);
  }

  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });
  try {
    const db = app.get(DataSource);
    let userIds: number[] = [];
    if (!renameOnly) {
      const users = await db.getRepository(MasonryMaterialUserEntity).find({
        select: { id: true },
        order: { id: 'ASC' },
      });
      userIds = users.map(({ id }) => id);
      if (!userIds.length) {
        throw new Error('В текущей БД нет пользователей. Сначала зарегистрируйте пользователя через API.');
      }

      await app.get(MasonryMaterialMinioService).verifyObjects(seedMediaKeys);
    }

    const faker = new Faker({ locale: [en, base] });
    faker.seed(1941);
    const cards = generateMasonryMaterialCards(count, new Date());
    const { inserted, renamed } = await db.transaction(async (manager) => {
      const materials = manager.getRepository(MasonryMaterialServiceEntity);
      const likes = manager.getRepository(MasonryMaterialLikeEntity);
      let inserted = 0;
      let renamed = 0;

      for (let offset = 0; offset < count; offset += CARD_BATCH_SIZE) {
        const batch: SeedCard[] = [];
        for (let i = offset; i < Math.min(offset + CARD_BATCH_SIZE, count); i += 1) {
          const card = cards.next().value;
          if (!card) throw new Error('Генератор карточек завершился раньше ожидаемого.');
          batch.push(card);
        }

        renamed += await renameExistingCards(manager, batch);
        if (renameOnly) continue;

        const result = await materials
          .createQueryBuilder()
          .insert()
          .values(batch.map(({ legacyName: _legacyName, ...card }) => ({
            ...card,
            creatorId: faker.helpers.arrayElement(userIds),
          })))
          .orIgnore()
          .returning(['id'])
          .execute();
        const newCards = result.raw as { id: number }[];
        inserted += newCards.length;

        let pendingLikes: Pick<MasonryMaterialLikeEntity, 'serviceId' | 'userId'>[] = [];
        for (const { id } of newCards) {
          const likeCount = faker.number.int({ min: 0, max: userIds.length });
          for (const userId of faker.helpers.arrayElements(userIds, likeCount)) {
            pendingLikes.push({ serviceId: id, userId });
            if (pendingLikes.length === LIKE_BATCH_SIZE) {
              await likes.insert(pendingLikes);
              pendingLikes = [];
            }
          }
        }
        if (pendingLikes.length) await likes.insert(pendingLikes);
      }

      return { inserted, renamed };
    });

    console.log(`Сокращено названий: ${renamed}.`);
    if (!renameOnly) {
      console.log(`Добавлено карточек: ${inserted}. Уже существовали: ${count - inserted}. Пользователей: ${userIds.length}.`);
    }
  } finally {
    await app.close();
  }
}

void seed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
