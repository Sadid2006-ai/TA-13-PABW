import { UnprocessableEntityException } from '@nestjs/common'

// Error validasi berformat { message, errors } dengan status 422
export function unprocessable(errors) {
  return new UnprocessableEntityException({
    message: 'Data yang dikirim tidak valid.',
    errors,
  })
}