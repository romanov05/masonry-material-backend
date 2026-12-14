import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsInt, IsNumber, IsString, Length, Matches, Max, Min, ValidateIf } from 'class-validator';
import { MASONRY_MATERIAL_ENGLISH_PATTERN } from '../masonry-material-english-description';

export class PublishMasonryMaterialDto {
  @ApiProperty({ example: 'Облицовочный клинкерный кирпич для наружных стен', minLength: 10, maxLength: 2000 })
  @IsString()
  @Length(10, 2000)
  shortDescription: string;

  @ApiPropertyOptional({ minLength: 50, maxLength: 100, description: 'Краткое описание на английском для поиска по фото' })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(50, 100)
  @Matches(MASONRY_MATERIAL_ENGLISH_PATTERN)
  shortDescriptionEn?: string;

  @ApiProperty({ example: 0.23, description: 'Раствор на 1 м³ кладки, м³', minimum: 0.001, maximum: 999.999 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  @Max(999.999)
  mortarPerM3: number;

  @ApiProperty({ example: 394, description: 'Расход, шт./м³', minimum: 1, maximum: 100000 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100000)
  consumptionPerM3: number;
}
