import {
  ConflictException,
  Dependencies,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { getRepositoryToken } from '@nestjs/typeorm'
import { compare, hash } from 'bcryptjs'
import { UserEntity } from '../entities/user.entity'
import { unprocessable } from '../common/errors'

@Injectable()
@Dependencies(getRepositoryToken(UserEntity), JwtService)
export class AuthService {
  constructor(usersRepository, jwtService) {
    this.usersRepository = usersRepository
    this.jwtService = jwtService
    this.revokedTokens = new Set() // token yang sudah logout
  }

  toPublicUser(user) {
    const { password, ...rest } = user
    return rest
  }

  async register(dto) {
    if (dto.password !== dto.password_confirmation) {
      throw unprocessable({ password_confirmation: ['Konfirmasi password tidak cocok.'] })
    }

    const exists = await this.usersRepository.findOneBy({ email: dto.email })
    if (exists) {
      throw new ConflictException({
        message: 'Email sudah terdaftar.',
        errors: { email: ['Email sudah terdaftar.'] },
      })
    }

    const user = await this.usersRepository.save(
      this.usersRepository.create({
        name: dto.name,
        email: dto.email,
        password: await hash(dto.password, 10),
        role: 'user',
      }),
    )

    const token = await this.jwtService.signAsync({ sub: user.id })

    return {
      message: 'Registrasi berhasil',
      user: this.toPublicUser(user),
      token,
    }
  }

  async login(dto) {
    const user = await this.usersRepository.findOneBy({ email: dto.email })

    if (!user || !(await compare(dto.password, user.password))) {
      throw new UnauthorizedException({ message: 'Email atau password salah' })
    }

    const token = await this.jwtService.signAsync({ sub: user.id })

    return {
      message: 'Login berhasil',
      user: this.toPublicUser(user),
      token,
    }
  }

  logout(token) {
    this.revokedTokens.add(token)
    return { message: 'Logout berhasil' }
  }

  // Dipakai oleh AuthGuard
  async verifyToken(token) {
    if (this.revokedTokens.has(token)) {
      throw new UnauthorizedException({ message: 'Token sudah tidak berlaku. Silakan login kembali.' })
    }

    let payload
    try {
      payload = await this.jwtService.verifyAsync(token)
    } catch {
      throw new UnauthorizedException({ message: 'Token tidak valid atau sudah kedaluwarsa.' })
    }

    const user = await this.usersRepository.findOneBy({ id: payload.sub })
    if (!user) {
      throw new UnauthorizedException({ message: 'Pengguna tidak ditemukan.' })
    }

    return user
  }
}