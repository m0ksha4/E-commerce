import { Types } from "mongoose"
import { DiscountEnum } from "src/common/enums"

export class Product {

        name:string
        slug:string
        description : string
        mainImage:string
        subImages:string[]
        price:number      
        discount:number
        discountType:DiscountEnum
        finalPrice : number
        stock:number
        createdBy:Types.ObjectId
        updatedBy:Types.ObjectId
        categoryId:Types.ObjectId
        subCategoryId:Types.ObjectId
        brandId:Types.ObjectId
        colors:string[]
        sizes:string[]
}
