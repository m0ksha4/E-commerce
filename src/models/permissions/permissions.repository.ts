import { Permission } from "./permissions.schema";
import { AbstractRepository } from "../abstract.repository";
import { PermissionsDocument } from "./permissions.schema";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";   

export class PermissionsRepository extends AbstractRepository<PermissionsDocument>{
    constructor(@InjectModel(Permission.name) permissionModel:Model<PermissionsDocument> ){
        super(permissionModel)
    }
}