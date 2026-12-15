import {
  Dependencies,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { getRepositoryToken } from '@nestjs/typeorm'
import { CommentEntity } from '../entities/comment.entity'
import { IdeaEntity } from '../entities/idea.entity'

@Injectable()
@Dependencies(getRepositoryToken(CommentEntity), getRepositoryToken(IdeaEntity))
export class CommentsService {
  constructor(commentsRepository, ideasRepository) {
    this.commentsRepository = commentsRepository
    this.ideasRepository = ideasRepository
  }

  present(comment) {
    const { user, ...rest } = comment
    return {
      ...rest,
      user: user ? { id: user.id, name: user.name } : undefined,
    }
  }

  async ensureIdeaExists(ideaId) {
    const idea = await this.ideasRepository.findOneBy({ id: ideaId })
    if (!idea) {
      throw new NotFoundException({ message: 'Ide tidak ditemukan.' })
    }
  }

  async findOneOrFail(id) {
    const comment = await this.commentsRepository.findOneBy({ id })
    if (!comment) {
      throw new NotFoundException({ message: 'Komentar tidak ditemukan.' })
    }
    return comment
  }

  async findAll(ideaId) {
    await this.ensureIdeaExists(ideaId)

    const comments = await this.commentsRepository.find({
      where: { idea_id: ideaId },
      relations: { user: true },
      order: { created_at: 'DESC', id: 'DESC' },
    })

    return comments.map((c) => this.present(c))
  }

  async create(user, ideaId, dto) {
    await this.ensureIdeaExists(ideaId)

    const saved = await this.commentsRepository.save(
      this.commentsRepository.create({
        idea_id: ideaId,
        user_id: user.id,
        isi: dto.isi,
      }),
    )

    return {
      message: 'Komentar berhasil ditambahkan',
      data: this.present(saved),
    }
  }

  async update(user, id, dto) {
    const comment = await this.findOneOrFail(id)

    if (comment.user_id !== user.id) {
      throw new ForbiddenException({ message: 'Anda tidak berhak mengubah komentar ini' })
    }

    await this.commentsRepository.update(id, { isi: dto.isi })

    return {
      message: 'Komentar berhasil diubah',
      data: this.present(await this.findOneOrFail(id)),
    }
  }

  async remove(user, id) {
    const comment = await this.findOneOrFail(id)

    if (comment.user_id !== user.id) {
      throw new ForbiddenException({ message: 'Anda tidak berhak menghapus komentar ini' })
    }

    await this.commentsRepository.delete(id)
    return { message: 'Komentar berhasil dihapus' }
  }
}