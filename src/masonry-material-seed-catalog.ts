import { Faker, base, en, ru } from '@faker-js/faker';
import { describeMasonryMaterialInEnglish } from './masonry-material/masonry-material-english-description';
import type { MasonryMaterialServiceEntity } from './masonry-material/entities/masonry-material-service.entity';

type Size = readonly [length: number, width: number, height: number];

interface MaterialFamily {
  type: string;
  shortType: string;
  imageUrl: string;
  videoUrl: string;
  grades: readonly string[];
  sizes: readonly Size[];
  lotSizes: readonly number[];
  joint: number;
  uses: readonly string[];
  details: readonly string[];
  notes: readonly string[];
}

const brickLots = [120, 144, 180, 192, 216, 240, 256, 288, 320, 336, 360, 384, 420, 480];
const blockLots = [24, 32, 36, 40, 48, 60, 72, 96, 120];

const families: readonly MaterialFamily[] = [
  {
    type: 'Поризованный керамический блок',
    shortType: 'Керамический блок',
    imageUrl: 'ceramic-block.jpg',
    videoUrl: 'ceramic-block.mp4',
    grades: ['М75', 'М100', 'М125'],
    sizes: [[250, 250, 219], [380, 250, 219], [440, 250, 219], [510, 250, 219], [398, 250, 219]],
    lotSizes: blockLots,
    joint: 12,
    uses: [
      'Крупный формат подходит для кладки наружных стен в малоэтажном строительстве.',
      'Блоки удобно раскладывать целыми рядами на протяжённых участках фасада.',
      'Для простенков и углов в раскладке предусматривают доборные элементы.',
    ],
    details: [
      'Вертикальные пустоты облегчают блок и уменьшают площадь сплошных керамических перемычек.',
      'Пазогребневые торцы помогают совмещать соседние блоки при кладке.',
      'Высота ряда позволяет быстрее поднять стену по сравнению с обычным кирпичным форматом.',
    ],
    notes: [
      'Перед кладкой первого ряда проверяют отметки основания и расположение проёмов.',
      'Для подрезки используют инструмент для пустотелой керамики, чтобы сохранить кромки.',
      'Свежую кладку укрывают сверху от осадков.',
      'Правила заполнения вертикальных стыков сверяют с проектом и инструкцией производителя.',
    ],
  },
  {
    type: 'Пустотелый керамический кирпич',
    shortType: 'Керамический кирпич',
    imageUrl: 'ceramic-brick-m150.jpg',
    videoUrl: 'ceramic-brick-m150.mp4',
    grades: ['М150'],
    sizes: [[250, 120, 65], [250, 120, 88], [240, 115, 71]],
    lotSizes: brickLots,
    joint: 10,
    uses: [
      'Кирпич предназначен для рядовой кладки стен и участков, которые затем облицовывают.',
      'Небольшой формат удобен на простенках и в местах примыкания к проёмам.',
      'Материал подходит для участков, где требуется перевязать кладку со стандартным кирпичным рядом.',
    ],
    details: [
      'Сквозные пустоты уменьшают массу кирпича и делают его удобнее при ручной укладке.',
      'На боковых гранях заметен продольный рельеф, а на постели расположены прямоугольные пустоты.',
      'Для раскладки рядов используют фактическую длину кирпича с учётом вертикального шва.',
    ],
    notes: [
      'Расположение резаных элементов лучше определить на сухой раскладке первого ряда.',
      'Толщину постельного шва контролируют по отметкам рядов.',
      'Перед расчётом закупки отдельно учитывают подрезку у углов и проёмов.',
      'Тип раствора и схему перевязки задают в проекте стены.',
    ],
  },
  {
    type: 'Трёхпустотный шлакоблок',
    shortType: 'Шлакоблок',
    imageUrl: 'cinder-block.jpg',
    videoUrl: 'cinder-block.mp4',
    grades: ['М50', 'М75', 'М100'],
    sizes: [[390, 190, 188], [390, 140, 188], [390, 120, 188], [400, 200, 200], [400, 150, 200]],
    lotSizes: blockLots,
    joint: 10,
    uses: [
      'Формат подходит для кладки хозяйственных помещений, внешних ограждений и технических стен.',
      'На длинных прямых участках блоки удобно укладывать между заранее выставленными углами.',
      'Блоки используют для заполнения каркаса при подходящей толщине стены.',
    ],
    details: [
      'Три вертикальные пустоты уменьшают массу блока, сохраняя перемычки между отверстиями.',
      'Серый блок с прямыми боковыми гранями удобен под последующую отделку.',
      'Одинаковая высота блоков упрощает разметку рядов по уровню.',
    ],
    notes: [
      'На наружном ограждении заранее продумывают защиту верхнего ряда от воды.',
      'Первый ряд раскладывают с учётом проходов коммуникаций и привязки проёмов.',
      'На участках под перемычками проверяют опирание по чертежам.',
      'После укладки каждого ряда контролируют горизонтальность и заполнение швов.',
    ],
  },
  {
    type: 'Пустотелый силикатный кирпич',
    shortType: 'Силикатный кирпич',
    imageUrl: 'silicate-brick-m150.jpg',
    videoUrl: 'silicate-brick-m150.mp4',
    grades: ['М150'],
    sizes: [[250, 120, 65], [250, 120, 88], [250, 85, 65]],
    lotSizes: brickLots,
    joint: 10,
    uses: [
      'Кирпич подходит для надземной кладки стен и перегородок при предусмотренной проектом защите от влаги.',
      'Светлый материал удобно использовать на участках, где рисунок рядов остаётся видимым.',
      'Формат подходит для участков с перевязкой вертикальных швов у простенков.',
    ],
    details: [
      'Светлые боковые грани сочетаются с нейтральным по цвету раствором.',
      'Круглые отверстия уменьшают массу кирпича и хорошо различимы на постели.',
      'Прямые кромки помогают выдерживать ровный рисунок швов.',
    ],
    notes: [
      'Для наружных участков заранее уточняют детали отвода воды от кладки.',
      'Оттенок раствора и способ расшивки проверяют на небольшом пробном фрагменте.',
      'Поддоны хранят под укрытием на ровной площадке.',
      'Подрезку в местах примыканий планируют до начала укладки ряда.',
    ],
  },
  {
    type: 'Стеновой газобетонный блок',
    shortType: 'Газобетонный блок',
    imageUrl: 'masonry-material-image-2854fdc0-8ecc-4aa2-a2ff-8df2b3c8d63f.png',
    videoUrl: 'masonry-material-video-e85f3667-0dda-40b6-a855-86f58a518d18.mp4',
    grades: ['D350', 'D400', 'D450', 'D500', 'D550', 'D600'],
    sizes: [[600, 150, 250], [600, 200, 250], [600, 250, 250], [600, 300, 250], [600, 375, 250],
      [600, 400, 250], [625, 200, 250], [625, 250, 250], [625, 300, 250], [625, 375, 250]],
    lotSizes: blockLots,
    joint: 3,
    uses: [
      'Газобетон подходит для стен и перегородок соответствующей толщины в малоэтажном строительстве.',
      'Крупный формат позволяет уменьшить число вертикальных стыков на длинной стене.',
      'На участках с проёмами блок удобно распиливать на доборные элементы.',
    ],
    details: [
      'Мелкопористая структура различима на поверхности и после распила блока.',
      'Ровные постельные грани подходят для кладки тонким швом.',
      'При выборе толщины стены учитывают плотность блока и требуемые характеристики конструкции.',
    ],
    notes: [
      'Первый ряд выравнивают по основанию, а последующие ряды ведут на тонкослойном клее.',
      'Перед нанесением клея подрезанные грани очищают от пыли.',
      'Места примыканий и опирания перемычек проверяют по чертежам узлов.',
      'Плотность материала учитывают при подборе крепежа для готовой стены.',
    ],
  },
  {
    type: 'Клинкерный кирпич',
    shortType: 'Клинкерный кирпич',
    imageUrl: 'masonry-material-image-31e984e2-261e-4b44-9010-b8cb15da517d.png',
    videoUrl: 'masonry-material-video-2768c601-529a-419c-91a3-de08aaa32ce7.mp4',
    grades: ['М300', 'М400', 'М500', 'М600'],
    sizes: [[250, 120, 65], [250, 85, 65], [240, 115, 71], [215, 102, 65]],
    lotSizes: brickLots,
    joint: 10,
    uses: [
      'Формат подходит для лицевой кладки фасадов и ограждений.',
      'Клинкер используют на простенках, входных группах и отдельных участках фасада.',
      'При сочетании с соседним материалом размер ряда согласуют с общей разметкой фасада.',
    ],
    details: [
      'Тёмная коричневая лицевая поверхность с неоднородной фактурой подчёркивает рисунок кладки.',
      'Фактура особенно заметна при боковом освещении фасада.',
      'Цвет высохшего раствора влияет на контраст между кирпичом и швами.',
    ],
    notes: [
      'Кирпичи из разных упаковок чередуют при укладке для равномерного распределения оттенка.',
      'Тип шва и оттенок раствора подбирают на пробном фрагменте.',
      'У входных групп и окон заранее проверяют раскладку вертикальных швов.',
      'Следы раствора убирают с лицевой поверхности до схватывания.',
    ],
  },
];

const series = [
  'Берег', 'Квартал', 'Горизонт', 'Рубеж', 'Аллея', 'Вереск', 'Вектор', 'Каскад',
  'Маяк', 'Усадьба', 'Акцент', 'Терраса', 'Створ', 'Форум', 'Ярус', 'Профиль',
  'Панорама', 'Меридиан', 'Арка', 'Вилла', 'Силуэт', 'Флигель', 'Ритм', 'Вершина',
  'Тихий двор', 'Лесной квартал', 'Старый порт', 'Светлый холм', 'Кленовый парк',
  'Новая линия', 'Каменный лог', 'Северный сад',
];
const seriesEditions = [
  'Классик', 'Оптима', 'Стандарт', 'Профи', 'Гранд', 'Компакт', 'Практик', 'Архитект',
  'Мастер', 'Строй', 'Лайн', 'Плюс', 'Основа', 'Модуль', 'Прайм', 'Формат',
];

export type SeedCard = { legacyName: string } & Pick<
  MasonryMaterialServiceEntity,
  'name' | 'shortDescription' | 'shortDescriptionEn' | 'status' | 'imageUrl' | 'videoUrl' |
  'mortarPerM3' | 'consumptionPerM3' | 'createdAt' | 'publishedAt'
>;

export const seedMediaKeys = families.flatMap(({ imageUrl, videoUrl }) => [imageUrl, videoUrl]);

export function* generateMasonryMaterialCards(count: number, now: Date): Generator<SeedCard> {
  const capacity = families.reduce(
    (total, { sizes, grades, lotSizes }) => total + sizes.length * grades.length * lotSizes.length,
    0,
  ) * series.length * seriesEditions.length;
  if (count > capacity) {
    throw new Error(`Запрошено ${count} карточек при ${capacity} уникальных вариантах.`);
  }

  const faker = new Faker({ locale: [ru, en, base] });
  faker.seed(751);
  const legacyNames = new Set<string>();

  while (legacyNames.size < count) {
    const family = faker.helpers.arrayElement(families);
    const size = faker.helpers.arrayElement(family.sizes);
    const grade = faker.helpers.arrayElement(family.grades);
    const lotSize = faker.helpers.arrayElement(family.lotSizes);
    const collection = `${faker.helpers.arrayElement(series)} ${faker.helpers.arrayElement(seriesEditions)}`;
    const dimensions = size.join('×');
    // Прежнее название определяет тот же порядок генерации и позволяет найти старую запись.
    const legacyName = `${family.type} ${grade} «${collection}» ${dimensions} — партия ${lotSize} шт.`;
    if (legacyNames.has(legacyName)) continue;

    legacyNames.add(legacyName);
    const name = `${family.shortType} ${grade} ${dimensions} №${legacyNames.size}`;
    const [length, width, height] = size;
    const masonryVolume = (length + family.joint) * (width + family.joint) * (height + family.joint);
    const consumptionPerM3 = Math.round(1_000_000_000 / masonryVolume);
    const mortarPerM3 = Number((1 - (length * width * height) / masonryVolume).toFixed(3));
    const use = faker.helpers.arrayElement(family.uses);
    const detail = faker.helpers.arrayElement(family.details);
    const note = faker.helpers.arrayElement(family.notes);
    const specifications = `Формат ${dimensions} мм, ${grade}. При номинальном шве ${family.joint} мм ориентировочный расход — ${consumptionPerM3} шт./м³.`;
    const lot = `В карточке указана партия из ${lotSize} шт.`;
    const shortDescription = faker.helpers.arrayElement([
      `${use} ${detail} ${specifications} ${note} ${lot}`,
      `${detail} ${note} ${use} ${lot} ${specifications}`,
      `${specifications} ${use} ${detail} ${lot} ${note}`,
      `${note} ${detail} ${use} ${specifications}`,
    ]);
    const createdAt = faker.date.recent({ days: 180, refDate: now });
    const publishedAt = faker.date.between({ from: createdAt, to: now });

    yield {
      name,
      legacyName,
      shortDescription,
      shortDescriptionEn: describeMasonryMaterialInEnglish(name, shortDescription),
      status: 'published',
      imageUrl: family.imageUrl,
      videoUrl: family.videoUrl,
      mortarPerM3,
      consumptionPerM3,
      createdAt,
      publishedAt,
    };
  }
}
