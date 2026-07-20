import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { ProductRepository } from "src/models/product/product.repository";
import { Product, productSchema } from "src/models/product/product.schema";
import { CategoryMongoModule } from "./category.mongo.module";
import { BrandMongoModule } from "./brand.mongo.module";
import { ProductMongoModule } from "./product.mongo.module";

@Module({
imports:[CategoryMongoModule,BrandMongoModule,ProductMongoModule],
providers:[],
exports:[]

})
export class CommonMongoModule{}