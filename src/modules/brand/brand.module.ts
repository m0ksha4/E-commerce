import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { BrandMongoModule } from 'src/shared/modules/brand.mongo.module';
import { CategoryMongoModule } from 'src/shared/modules/category.mongo.module';
import { BrandFactoryService } from './factory/factory.brand';

@Module({
  imports:[BrandMongoModule,CategoryMongoModule],
  controllers: [BrandController],
  providers: [BrandService,BrandFactoryService],
})
export class BrandModule {}
