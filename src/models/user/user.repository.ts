import { InjectModel } from "@nestjs/mongoose";
import { AbstractRepository } from "../abstract.repository";
import { User } from "./user.schema";
import { Model } from "mongoose";
import { IUser } from "src/common/interface/user.interface";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UserRepository extends AbstractRepository<IUser>{
    constructor(@InjectModel(User.name) userModel:Model<IUser>){
        super(userModel)
    }
}