import { Controller, Get, Post, Body , Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from 'src/common/guards/authientication.guard';
import { IsPublic } from 'src/common/decorators/public.decorators';

@UseGuards(AuthGuard)
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService)
  {} 
 @Post('/register')
 @IsPublic()
  async register(
    @Body() registerDto:RegisterDto ){
     const createdCustomer = await this.authService.register(registerDto)
     return { 
      message:'user created successfully',
      success:true,
      data : {createdCustomer}
     }
    }
    @Post('login')
    @IsPublic()
  async login(@Body() loginDto:LoginDto){
   const objResult = await this.authService.login(loginDto)
    return{
      message:'login successfully',
      success:true,
      data : {objResult}
    }
   
  }
}
