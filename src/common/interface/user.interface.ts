import { SYS_GENDER } from "../enums"

export interface IUser{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string}

export interface IAdmin{
    userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
address:string
}

export interface ICustomer{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
isActive:boolean
}
export interface ISeller{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
storeName: string
}

