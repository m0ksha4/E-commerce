import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { ProductMongoModule } from 'src/shared/modules/product.mongo.module';
import { OrderMongoModule } from 'src/shared/modules/order.mongo.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports:[ProductMongoModule,OrderMongoModule,ConfigModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
