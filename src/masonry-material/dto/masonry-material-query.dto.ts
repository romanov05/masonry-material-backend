import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, Max, Min, ValidateIf } from 'class-validator';

// фильтр списка: расход не больше значения ползунка
export class MasonryMaterialFiltersDto {
  @ApiPropertyOptional({ example: 200, description: 'Максимальный расход, шт./м³' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(2147483647)
  maxConsumption?: number;
}

export const MASONRY_MATERIAL_PAGE_SIZE = 24;
export const MASONRY_MATERIAL_MAX_PAGE_SIZE = 100;

export class MasonryMaterialPageQueryDto extends MasonryMaterialFiltersDto {
  @ApiPropertyOptional({ default: 1, minimum: 1, maximum: 1000000 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000000)
  page: number = 1;

  @ApiPropertyOptional({ default: MASONRY_MATERIAL_PAGE_SIZE, minimum: 1, maximum: MASONRY_MATERIAL_MAX_PAGE_SIZE })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MASONRY_MATERIAL_MAX_PAGE_SIZE)
  limit: number = MASONRY_MATERIAL_PAGE_SIZE;
}

// ?id= возвращает выбранную карточку, ?next=true обращается к пакету в Redis.
export class MasonryMaterialFeedQueryDto {
  @ApiPropertyOptional({ example: 12, description: 'id текущей услуги; можно не указывать только вместе с next=true' })
  // id проверяется, если он передан или если нет next=true (тогда отсутствие id → 400)
  @ValidateIf((query: MasonryMaterialFeedQueryDto) => query.id !== undefined || query.next !== true)
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(2147483647)
  id?: number;

  @ApiPropertyOptional({ example: true, description: 'true — следующая карточка в сессии; без id — первая в пакете' })
  @IsOptional()
  @Transform(({ value }) => (value === 'true' ? true : value === 'false' ? false : value))
  @IsBoolean()
  next?: boolean;
}
