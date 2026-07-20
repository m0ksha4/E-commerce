import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { productFactoryService } from './factory/factory.product';

@Controller('product')
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly productFactoryService:productFactoryService) {}

  @Post()
 async create(@Body() createProductDto: CreateProductDto) {
    //1.factory 
    const product =
     this.productFactoryService.createProduct(createProductDto)
    //2. service 
    const createProduct = await this.productService.create(product)
     //3.send response
   return {
    message : 'Product Created Successfully',
    success:true,
    data: createProduct
  }


  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(+id);
  }
}
