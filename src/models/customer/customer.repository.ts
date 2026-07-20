import { ICustomer } from "src/common/interface/user.interface";
import { AbstractRepository } from "../abstract.repository";
import { InjectModel } from "@nestjs/mongoose";
import { Customer } from "./customer.schema";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";

@Injectable()
export class CustomerRepository extends AbstractRepository<ICustomer>{
    constructor(@InjectModel(Customer.name)customerModel:Model<ICustomer>){
        super(customerModel)
    }
}