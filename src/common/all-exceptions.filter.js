import { Catch, HttpException } from '@nestjs/common'

// Semua error dikembalikan berformat { message, errors? } seperti Laravel
@Catch()
export class AllExceptionsFilter {
  catch(exception, host) {
    const res = host.switchToHttp().getResponse()

    if (exception instanceof HttpException) {
      const status = exception.getStatus()
      const response = exception.getResponse()

      let message = typeof response === 'string' ? response : response.message
      if (Array.isArray(message)) message = message.join(', ')

      const body = { message }
      if (response && typeof response === 'object' && response.errors) {
        body.errors = response.errors
      }
      return res.status(status).json(body)
    }

    console.error(exception)
    return res.status(500).json({ message: 'Terjadi kesalahan pada server.' })
  }
}