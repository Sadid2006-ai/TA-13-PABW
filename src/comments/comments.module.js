import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { CommentEntity } from '../entities/comment.entity'
import { IdeaEntity } from '../entities/idea.entity'
import { CommentsController } from './comments.controller'
import { CommentsService } from './comments.service'

@Module({
  imports: [TypeOrmModule.forFeature([CommentEntity, IdeaEntity])],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}