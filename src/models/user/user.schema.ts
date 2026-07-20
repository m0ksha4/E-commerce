import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

import {  Types } from "mongoose";
import { SYS_GENDER } from "src/common/enums";

@Schema({timestamps:true,discriminatorKey:'role'})
export class User{
    _id:Types.ObjectId

    @Prop({type:String,required:true,minlength:2,maxlength:20})
    userName:string

    @Prop({type:String,required:true})
    email:string

     @Prop({type:String,required:true})    
    password:string

    @Prop({type:String})
    phoneNumber?:string

    @Prop({type:String,enum:SYS_GENDER})
    gender:SYS_GENDER|undefined
  
    @Prop({type:String})
    profilePic:string
}
export const userSchema = SchemaFactory.createForClass(User)