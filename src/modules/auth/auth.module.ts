import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserMongoModule } from 'src/shared/modules/user.mongo.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MailModule } from 'src/shared/mail/mail.module';
import { PermissionsRepository } from 'src/models/permissions/permissions.repository';
import { MongooseModule } from '@nestjs/mongoose';
import { Permission, permissionSchema } from 'src/models/permissions/permissions.schema';

@Module({
  imports:[
    UserMongoModule,
    MongooseModule.forFeature([{name:Permission.name,schema:permissionSchema}]),
    MailModule,
    JwtModule.registerAsync({
      inject:[ConfigService],
      useFactory:(configService:ConfigService)=>({
        secret:configService.get('jwt').accessSecret,
        signOptions:{expiresIn:'1d'}
      })
    })
  ],
  controllers: [AuthController],
  providers: [AuthService,PermissionsRepository],
})
export class AuthModule {}
