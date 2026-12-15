import {
  Bind,
  Body,
  Controller,
  Delete,
  Dependencies,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Put,
  Req,
  Res,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import { FileFieldsInterceptor } from '@nestjs/platform-express'
import { AuthGuard } from '../auth/auth.guard'
import { DtoValidationPipe } from '../common/dto-validation.pipe'
import { toId } from '../common/params'
import { baseUrl } from '../common/url'
import { IdeaDto } from './dto/idea.dto'
import { StatusDto } from './dto/status.dto'
import { IdeasService } from './ideas.service'
import { presentIdea } from './idea.presenter'

// File ditampung di memori dulu, validasinya dilakukan manual agar error-nya 422
const uploadFields = FileFieldsInterceptor(
  [
    { name: 'gambar', maxCount: 1 },
    { name: 'dokumen', maxCount: 1 },
  ],
  { limits: { fileSize: 20 * 1024 * 1024 } },
)

@Controller('ideas')
@Dependencies(IdeasService)
export class IdeasController {
  constructor(ideasService) {
    this.ideasService = ideasService
  }

  // ===== PUBLIK =====
  @Get()
  @Bind(Req())
  async findAll(req) {
    const ideas = await this.ideasService.findAll()
    return ideas.map((idea) => presentIdea(idea, baseUrl(req)))
  }

  @Get(':id')
  @Bind(Req(), Param('id'))
  async findOne(req, id) {
    const idea = await this.ideasService.findOne(toId(id))
    return presentIdea(idea, baseUrl(req))
  }

  @Get(':id/gambar')
  @Bind(Param('id'), Res())
  async gambar(id, res) {
    const path = await this.ideasService.getFilePath(toId(id), 'gambar')
    return res.sendFile(path)
  }

  @Get(':id/dokumen')
  @Bind(Param('id'), Res())
  async dokumen(id, res) {
    const path = await this.ideasService.getFilePath(toId(id), 'dokumen')
    return res.sendFile(path)
  }

  // ===== WAJIB LOGIN =====
  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(uploadFields)
  @Bind(Req(), Body(new DtoValidationPipe(IdeaDto)), UploadedFiles())
  async create(req, dto, files) {
    const idea = await this.ideasService.create(req.user, dto, files)
    return {
      message: 'Ide berhasil ditambahkan',
      data: presentIdea(idea, baseUrl(req)),
    }
  }

  // Ubah lewat PUT (untuk JSON)
  @Put(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(uploadFields)
  @Bind(Req(), Param('id'), Body(new DtoValidationPipe(IdeaDto)), UploadedFiles())
  async update(req, id, dto, files) {
    const idea = await this.ideasService.update(req.user, toId(id), dto, files)
    return {
      message: 'Ide berhasil diubah',
      data: presentIdea(idea, baseUrl(req)),
    }
  }

  // Ubah lewat POST + _method=PUT (dipakai React untuk FormData)
  @Post(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  @UseInterceptors(uploadFields)
  @Bind(Req(), Param('id'), Body(new DtoValidationPipe(IdeaDto)), UploadedFiles())
  async updateViaPost(req, id, dto, files) {
    const idea = await this.ideasService.update(req.user, toId(id), dto, files)
    return {
      message: 'Ide berhasil diubah',
      data: presentIdea(idea, baseUrl(req)),
    }
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @Bind(Req(), Param('id'))
  async remove(req, id) {
    return this.ideasService.remove(req.user, toId(id))
  }

  // Khusus admin
  @Patch(':id/status')
  @UseGuards(AuthGuard)
  @Bind(Req(), Param('id'), Body(new DtoValidationPipe(StatusDto)))
  async updateStatus(req, id, dto) {
    const idea = await this.ideasService.updateStatus(req.user, toId(id), dto)
    return {
      message: 'Status ide berhasil diubah',
      data: presentIdea(idea, baseUrl(req)),
    }
  }
}