import { IsIn, IsNotEmpty } from 'class-validator'

export class StatusDto {
  @IsIn(['Diajukan', 'Diproses', 'Selesai', 'Ditolak'], {
    message: 'Status harus salah satu dari: Diajukan, Diproses, Selesai, Ditolak.',
  })
  @IsNotEmpty({ message: 'Status wajib diisi.' })
  status
}