import { MailerModule } from "@nestjs-modules/mailer";
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MailService } from "./mail.service";

@Module({
    imports:[MailerModule.forRootAsync({
        inject:[ConfigService],
        useFactory:(configService:ConfigService)=>({
            
            transport: {
        host: configService.get('mail').host,
        port: configService.get('mail').port,
        auth: {
          user: configService.get('mail').user,
          pass: configService.get('mail').pass
        }
     },
     defaults:{from:"`demo-app`<mohamedebrahim9879@gmail.com>"}
 })

    })],
    controllers:[],
    providers:[MailService],
    exports:[MailService]

})

export class MailModule{}
