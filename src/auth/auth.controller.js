import {
  Bind,
  Body,
  Controller,
  Dependencies,
  Get,
  HttpCode,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common'
import { AuthService } from './auth.service'
import { AuthGuard } from './auth.guard'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import { DtoValidationPipe } from '../common/dto-validation.pipe'

@Controller()
@Dependencies(AuthService)
export class AuthController {
  constructor(authService) {
    this.authService = authService
  }

  @Post('register')
  @Bind(Body(new DtoValidationPipe(RegisterDto)))
  async register(dto) {
    return this.authService.register(dto)
  }

  @Post('login')
  @HttpCode(200)
  @Bind(Body(new DtoValidationPipe(LoginDto)))
  async login(dto) {
    return this.authService.login(dto)
  }

  @Get('me')
  @UseGuards(AuthGuard)
  @Bind(Req())
  async me(req) {
    return this.authService.toPublicUser(req.user)
  }

  @Post('logout')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @Bind(Req())
  async logout(req) {
    return this.authService.logout(req.token)
  }
}