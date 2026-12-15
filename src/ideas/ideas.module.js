import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { IdeaEntity } from '../entities/idea.entity'
import { IdeasController } from './ideas.controller'
import { IdeasService } from './ideas.service'

@Module({
  imports: [TypeOrmModule.forFeature([IdeaEntity])],
  controllers: [IdeasController],
  providers: [IdeasService],
})
export class IdeasModule {}