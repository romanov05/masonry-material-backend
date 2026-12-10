import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MasonryMaterialController } from './masonry-material.controller';
import { MasonryMaterialService } from './masonry-material.service';
import { MasonryMaterialFeedService } from './masonry-material-feed.service';
import { MasonryMaterialMinioService } from './masonry-material-minio.service';
import { MasonryMaterialServiceEntity } from './entities/masonry-material-service.entity';
import { MasonryMaterialUserEntity } from './entities/masonry-material-user.entity';
import { MasonryMaterialLikeEntity } from './entities/masonry-material-like.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MasonryMaterialServiceEntity,
      MasonryMaterialUserEntity,
      MasonryMaterialLikeEntity,
    ]),
  ],
  controllers: [MasonryMaterialController],
  providers: [MasonryMaterialService, MasonryMaterialMinioService, MasonryMaterialFeedService],
  exports: [MasonryMaterialMinioService],
})
export class MasonryMaterialModule {}
