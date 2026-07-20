import { Injectable } from '@nestjs/common';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductRepository } from 'src/models/product/product.repository';
import { BrandRepository } from 'src/models/brand/brand.repository';
import { CategoryRepository } from 'src/models/category/category.repository';
import { categoryNotFound } from '../category/error';
import { brandNotFound } from '../brand/error';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
   private readonly productRepo:ProductRepository,
   private readonly brandRepo:BrandRepository,
   private readonly categoryRepo:CategoryRepository
  ){}
  async create(product:Product) {
   //1. check if product exist
   const productExist =  await this.productRepo.getOne({name:product.name.toLowerCase().trim()})
   //2. if yes , update stock for business wise
    if(productExist){
    return await this.productRepo.updateOne(
        {_id:product.categoryId},
      {stock:{$inc:product.stock}})
    }
   //3. check  category existence into DB
    const  categoryExist =  await this.categoryRepo.getOne({_id:product.categoryId})
    if (!categoryExist){
     throw categoryNotFound
    }
   //4. check if brand existence into DB
     const  brandExist =  await this.brandRepo.getOne({_id:product.brandId})
    if (!brandExist){
     throw brandNotFound}

   //5. create product into DB 
   return await this.productRepo.create(product)
   
  }

  findAll() {
    return `This action returns all product`;
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
