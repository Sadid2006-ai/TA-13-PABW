import { Dependencies, Injectable, UnauthorizedException } from '@nestjs/common'
import { AuthService } from './auth.service'

@Injectable()
@Dependencies(AuthService)
export class AuthGuard {
  constructor(authService) {
    this.authService = authService
  }

  async canActivate(context) {
    const req = context.switchToHttp().getRequest()
    const header = req.headers['authorization'] || ''
    const [type, token] = header.split(' ')

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException({ message: 'Anda belum login. Token tidak ditemukan.' })
    }

    req.user = await this.authService.verifyToken(token)
    req.token = token
    return true
  }
}