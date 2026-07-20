import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MailModule } from 'src/shared/mail/mail.module';
import { FileUploadModule } from 'src/shared/file-upload/file-upload.module';

@Module({
  imports:[MailModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
