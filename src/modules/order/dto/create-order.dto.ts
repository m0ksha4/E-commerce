import { IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator"
import { paymentmethodEnum } from "src/common/enums"

export class CreateOrderDto {
    @IsMongoId()
    @IsNotEmpty()
    address:string

    @IsString()
    @IsEnum(paymentmethodEnum)
    paymentMethod:paymentmethodEnum

   @IsMongoId()
   @IsNotEmpty()
    productId:string

    @IsNumber()
    @IsPositive()
    @IsNotEmpty()
    quantity:number
}
