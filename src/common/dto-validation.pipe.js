import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { unprocessable } from './errors'

// Pengganti ValidationPipe bawaan (yang tidak jalan di JavaScript murni)
export class DtoValidationPipe {
  constructor(dtoClass) {
    this.dtoClass = dtoClass
  }

  async transform(value) {
    const instance = plainToInstance(this.dtoClass, value || {})
    const errors = await validate(instance, { whitelist: true })

    if (errors.length > 0) {
      const result = {}
      for (const e of errors) {
        const c = e.constraints || {}
        result[e.property] = c.isNotEmpty ? [c.isNotEmpty] : Object.values(c)
      }
      throw unprocessable(result)
    }

    return instance
  }
}