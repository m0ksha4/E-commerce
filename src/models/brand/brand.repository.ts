import { Model } from "mongoose";
import { AbstractRepository } from "../abstract.repository";
import { Brand, TBrand } from "./brand.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";

@Injectable()
export class BrandRepository extends AbstractRepository<TBrand>{
 constructor(@InjectModel(Brand.name) brandModel:Model<TBrand>){
    super(brandModel)
 }
}