import { applyDecorators } from "@nestjs/common";
import { IsNotEmpty, IsString, Max, MaxLength, Min,
     MinLength, registerDecorator, ValidationOptions,ValidationArguments } from 'class-validator'
import { DiscountEnum } from "../enums";

export function IsName(min: number =2,max : number=20){
    return applyDecorators(IsString(),IsNotEmpty(),MinLength(min),MaxLength(max))
}

export function IsValidDiscount(validationOptions?:ValidationOptions){
    return function (object:any,propertyName:string){
        registerDecorator({
            name:'IsValidDiscount',
            target:object.constructor,
            propertyName:propertyName,
            options:validationOptions,
            validator:{
                validate(value:any, args:ValidationArguments) {
                    const obj=args.object as any 
                    const {discountType,price} = obj
                if(discountType==DiscountEnum.percentage){
                    return typeof value === 'number'&& value >= 0 && value <=100 }

                    if(discountType==DiscountEnum.fixedAmount){
                    return typeof value === 'number'&& value >= 0 && value <=price }

                    return true // allow is no disCount
                },
                defaultMessage(args:ValidationArguments) {
                    const obj=args.object as any 
                    const {discountType,price,discount} = obj // body

                     if(discountType==DiscountEnum.percentage){
                        if(discount > 100 ){
                        return "Discount amount can't exceed 100 when type is percentage"}
                        return "Discount must be a valid positve number"
                     }
                     
                     if(discountType==DiscountEnum.fixedAmount){
                        if(discount>price){
                            return 'Discount amount cant exceed price'
                        }
                        return "Discount must be a valid positve number"
                     }
                     return ' invalid Discount amount '
                },

            }
        })
    }
}