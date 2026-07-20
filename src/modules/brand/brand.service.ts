import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';
import { BrandRepository } from 'src/models/brand/brand.repository';
import { CategoryRepository } from 'src/models/category/category.repository';

@Injectable()
export class BrandService {
  constructor(
    private readonly brandRepository:BrandRepository,
    private readonly categoryRepository:CategoryRepository){}
 async create(brand:Brand) {
    //1.check if brand Exist
 const brandExist = await this.brandRepository.getOne({name:brand.name})
    //2.if yes throw Error
    if(brandExist){
      throw new ConflictException('Brand already Exist')
    }
    //3. check categories
    const categories = await this.categoryRepository.getAll({
      _id:{ $in : brand.categoryIds } 
    })
    if(categories.length != brand.categoryIds.length){
      throw new NotFoundException('Some Categories Not Found')
    }
    //4.create Brand
   return await this.brandRepository.create(brand)
  }

  findAll() {
    return `This action returns all brand`;
  }

  findOne(id: number) {
    return `This action returns a #${id} brand`;
  }

  update(id: number, updateBrandDto: UpdateBrandDto) {
    return `This action updates a #${id} brand`;
  }

  remove(id: number) {
    return `This action removes a #${id} brand`;
  }
}
