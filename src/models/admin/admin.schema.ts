import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { SYS_GENDER } from "src/common/enums";


@Schema({timestamps:true,discriminatorKey:'role'})
export class Admin{
    _id:Types.ObjectId
    userName:string
    email:string
    password:string
    phoneNumber?:string
    gender:SYS_GENDER|undefined
    profilePic:string

    @Prop({type:String})
    address:string
}

export const adminSchema= SchemaFactory.createForClass(Admin)