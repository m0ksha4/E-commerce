import { Model } from "mongoose";
import { AbstractRepository } from "../abstract.repository";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
import { Order, TOrder } from "./order.schema";

@Injectable()
export class OrderRepository extends AbstractRepository<TOrder>{
 constructor(@InjectModel(Order.name) orderModel:Model<TOrder>){
    super(orderModel)
 }
}