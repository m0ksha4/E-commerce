import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { CategoryRepository } from 'src/models/category/category.repository';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository:CategoryRepository){}
 async create(category:Category) {
    //1. check is existence
   const categoryExist = await this.categoryRepository.getOne({name:category.name})
    //2.if exist 
    if(categoryExist){
      throw new ConflictException('Category already Exists')
    }
    //3. create Category 
    return await this.categoryRepository.create(category)
  }

  findAll() {
    return `This action returns all category`;
  }

  findOne(id: number) {
    return `This action returns a #${id} category`;
  }

  update(id: number, updateCategoryDto: UpdateCategoryDto) {
    return `This action updates a #${id} category`;
  }

  remove(id: number) {
    return `This action removes a #${id} category`;
  }
}
