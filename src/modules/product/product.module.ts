import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { CommonMongoModule } from 'src/shared/modules/common.mongo.module';
import { productFactoryService } from './factory/factory.product';
import { ProductMongoModule } from 'src/shared/modules/product.mongo.module';
import { BrandMongoModule } from 'src/shared/modules/brand.mongo.module';
import { CategoryMongoModule } from 'src/shared/modules/category.mongo.module';

@Module({
  imports:[ProductMongoModule,BrandMongoModule,CategoryMongoModule],
  controllers: [ProductController],
  providers: [ProductService,productFactoryService],
})
export class ProductModule {}
