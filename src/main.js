import 'dotenv/config'
import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { AllExceptionsFilter } from './common/all-exceptions.filter'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.setGlobalPrefix('api')

  app.enableCors({
    origin: [process.env.FRONTEND_URL || 'http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type,Accept,Authorization',
  })

  app.useGlobalFilters(new AllExceptionsFilter())

  const port = process.env.PORT || 3000
  await app.listen(port)
  console.log(`Kolaborasa API berjalan di http://localhost:${port}/api`)
}

bootstrap()