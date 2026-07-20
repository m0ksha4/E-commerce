import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { SYS_GENDER } from "src/common/enums";


@Schema({timestamps:true,discriminatorKey:'role'})
export class Seller{
    _id:Types.ObjectId   
    userName:string
    email:string
    password:string
    phoneNumber?:string
    gender:SYS_GENDER|undefined
    profilePic:string

    @Prop({type:String})
    storeName: string
}
export const sellerSchema = SchemaFactory.createForClass(Seller)