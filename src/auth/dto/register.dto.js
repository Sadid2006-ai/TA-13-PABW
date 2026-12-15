import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'

export class RegisterDto {
  @IsString({ message: 'Nama harus berupa teks.' })
  @MaxLength(255, { message: 'Nama maksimal 255 karakter.' })
  @IsNotEmpty({ message: 'Nama wajib diisi.' })
  name

  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email wajib diisi.' })
  email

  @IsString({ message: 'Password harus berupa teks.' })
  @MinLength(6, { message: 'Password minimal 6 karakter.' })
  @IsNotEmpty({ message: 'Password wajib diisi.' })
  password

  @IsString({ message: 'Konfirmasi password harus berupa teks.' })
  @IsNotEmpty({ message: 'Konfirmasi password wajib diisi.' })
  password_confirmation
}