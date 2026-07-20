import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { OrderRepository } from "src/models/order/order.repository";
import { Order, orderSchema } from "src/models/order/order.schema";

@Module({
imports:[
    MongooseModule.forFeature([
        {
            name:Order.name,
            schema:orderSchema
        }
    ])
],
providers:[OrderRepository],
exports:[OrderRepository]

})
export class OrderMongoModule{}