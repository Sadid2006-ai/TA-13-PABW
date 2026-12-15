import { NotFoundException } from '@nestjs/common'

// Ubah parameter :id menjadi angka, kalau tidak valid -> 404
export function toId(raw) {
  const id = Number(raw)
  if (!Number.isInteger(id) || id < 1) {
    throw new NotFoundException({ message: 'Data tidak ditemukan.' })
  }
  return id
}