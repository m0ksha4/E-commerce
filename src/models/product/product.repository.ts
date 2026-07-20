import { Model } from "mongoose";
import { AbstractRepository } from "../abstract.repository";
import { Product, TProduct } from "./product.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ProductRepository extends AbstractRepository<TProduct>{
 constructor(@InjectModel(Product.name) productModel:Model<TProduct>){
    super(productModel)
 }
}