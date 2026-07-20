import { Types } from "mongoose";
import { CreateProductDto } from "../dto/create-product.dto";
import { Product } from "../entities/product.entity";
import slugify from 'slugify'
import { Injectable } from "@nestjs/common";
Injectable()
export class productFactoryService{
    createProduct (createProductDto:CreateProductDto){
        const newProduct = new Product()
        newProduct.name= createProductDto.name.toLowerCase().trim()
        newProduct.slug= slugify(newProduct.name)
        newProduct.description = createProductDto.description
        newProduct.mainImage = createProductDto.mainImage
        newProduct.subImages = createProductDto.subImages
        newProduct.price = createProductDto.price
        newProduct.discountType = createProductDto.discountType
        newProduct.discount = createProductDto.discount 
        newProduct.stock = createProductDto.stock
        newProduct.sizes = createProductDto.sizes
        newProduct.colors = createProductDto.colors
        newProduct.brandId =  new Types.ObjectId(createProductDto.brandId)
        newProduct.categoryId = new Types.ObjectId(createProductDto.categoryId)
return newProduct
    }
}