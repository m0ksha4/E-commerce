import { GetObjectCommandOutput } from "@aws-sdk/client-s3"

export interface IUploadProvider{
    upload(file:Express.Multer.File,folder?:string):Promise<string>
    delete(key:string):Promise<void>
    get(key:string):Promise<GetObjectCommandOutput>
}