import { IAdmin } from "src/common/interface/user.interface";
import { AbstractRepository } from "../abstract.repository";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";
import { Admin } from "./admin.schema";

@Injectable()
export class AdminRepository extends AbstractRepository<IAdmin>{
    constructor(@InjectModel(Admin.name)adminModel:Model<IAdmin>){
        super(adminModel)
    }
}