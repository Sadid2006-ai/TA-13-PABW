import {
  Bind,
  Body,
  Controller,
  Delete,
  Dependencies,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common'
import { AuthGuard } from '../auth/auth.guard'
import { DtoValidationPipe } from '../common/dto-validation.pipe'
import { toId } from '../common/params'
import { CommentDto } from './dto/comment.dto'
import { CommentsService } from './comments.service'

@Controller()
@Dependencies(CommentsService)
export class CommentsController {
  constructor(commentsService) {
    this.commentsService = commentsService
  }

  // PUBLIK
  @Get('ideas/:id/comments')
  @Bind(Param('id'))
  async findAll(id) {
    return this.commentsService.findAll(toId(id))
  }

  // WAJIB LOGIN
  @Post('ideas/:id/comments')
  @UseGuards(AuthGuard)
  @Bind(Req(), Param('id'), Body(new DtoValidationPipe(CommentDto)))
  async create(req, id, dto) {
    return this.commentsService.create(req.user, toId(id), dto)
  }

  @Put('comments/:id')
  @UseGuards(AuthGuard)
  @Bind(Req(), Param('id'), Body(new DtoValidationPipe(CommentDto)))
  async update(req, id, dto) {
    return this.commentsService.update(req.user, toId(id), dto)
  }

  @Delete('comments/:id')
  @UseGuards(AuthGuard)
  @Bind(Req(), Param('id'))
  async remove(req, id) {
    return this.commentsService.remove(req.user, toId(id))
  }
}