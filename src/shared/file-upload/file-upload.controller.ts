import { Controller, Post, UploadedFile, UploadedFiles, UseInterceptors } from "@nestjs/common";
import { S3Provider } from "./provider/s3.provider";
import { FileInterceptor, FilesInterceptor } from "@nestjs/platform-express";
import { IsPublic } from "src/common/decorators/public.decorators";
@Controller('/upload')
@IsPublic()
export class FileUploadController{
    constructor(private readonly s3Provider:S3Provider){}
    //1.handel singel image
    @Post("/image")
    @UseInterceptors(FileInterceptor('file'))
 async uploadSingelFile(@UploadedFile() file:Express.Multer.File){
   const url = await this.s3Provider.upload(file)
   return{success:true,data:{url}}
 }

    //2.handel multi images
//      @Post("/images")
//     @UseInterceptors(FilesInterceptor('files'))
//  async uploadMultiFile(@UploadedFiles() files:Express.Multer.File[]){
//    const url = await this.s3Provider.upload(files)
//    return{success:true,data:{url}}
//  } 
}