import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CommentDto {
  @IsString({ message: 'Komentar harus berupa teks.' })
  @MaxLength(1000, { message: 'Komentar maksimal 1000 karakter.' })
  @IsNotEmpty({ message: 'Komentar wajib diisi.' })
  isi
}