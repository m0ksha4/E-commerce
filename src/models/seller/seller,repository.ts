import { ISeller } from "src/common/interface/user.interface";
import { AbstractRepository } from "../abstract.repository";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { Seller } from "./seller.schema";

@Injectable()
export class SellerRepository extends AbstractRepository<ISeller>{
    constructor(@InjectModel(Seller.name)sellerModel:Model<ISeller>){
        super(sellerModel)
    }
}