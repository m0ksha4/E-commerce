import { Transform } from "class-transformer";
import { IsArray, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from "class-validator";
import { IsName, IsValidDiscount } from "src/common/dto/validation.dto";
import { DiscountEnum } from "src/common/enums";

export class CreateProductDto {
    @IsName()
    name:string

    @IsString()
    @IsOptional()
    @IsOptional()
    description:string;

    @IsNumber()
    @IsPositive()
    @Min(1)
    price:number;

    @IsValidDiscount()
    @IsOptional()
    discount:number;

    @IsString()
    @IsEnum(DiscountEnum)
    @IsOptional()
    discountType:DiscountEnum;

    @IsString()
    @IsNotEmpty()
    mainImage:string;

    @IsArray()
    @IsString({each:true})
    @IsOptional()
    subImages:string[];

    @IsNumber()
    @Transform(({value})=>value ?? 1)
    stock:number;

    @IsArray()
    @IsString({each:true})
    sizes:string[]

    @IsArray()
    @IsString({each:true})
    colors:string[];

    @IsMongoId()
    categoryId:string;

    @IsMongoId()
    brandId:string
}
