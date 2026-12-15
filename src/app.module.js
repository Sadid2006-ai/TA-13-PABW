import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from './auth/auth.module'
import { CommentsModule } from './comments/comments.module'
import { IdeasModule } from './ideas/ideas.module'
import { UserEntity } from './entities/user.entity'
import { IdeaEntity } from './entities/idea.entity'
import { CommentEntity } from './entities/comment.entity'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config) => ({
        type: 'mysql',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        entities: [UserEntity, IdeaEntity, CommentEntity],
        synchronize: true, // tabel dibuat otomatis (cukup untuk tugas)
      }),
    }),
    AuthModule,
    IdeasModule,
    CommentsModule,
  ],
})
export class AppModule {}