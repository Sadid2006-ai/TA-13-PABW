import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class IdeaDto {
  @IsString({ message: 'Judul harus berupa teks.' })
  @MaxLength(255, { message: 'Judul maksimal 255 karakter.' })
  @IsNotEmpty({ message: 'Judul wajib diisi.' })
  judul

  @IsString({ message: 'Kategori harus berupa teks.' })
  @MaxLength(100, { message: 'Kategori maksimal 100 karakter.' })
  @IsNotEmpty({ message: 'Kategori wajib diisi.' })
  kategori

  @IsString({ message: 'Ringkasan harus berupa teks.' })
  @IsNotEmpty({ message: 'Ringkasan wajib diisi.' })
  ringkasan
}