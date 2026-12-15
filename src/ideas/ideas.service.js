import {
  Dependencies,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { getRepositoryToken } from '@nestjs/typeorm'
import { IdeaEntity } from '../entities/idea.entity'
import { deleteFile, fileExists, saveFile, absPath } from '../common/storage'
import { validateFiles } from '../common/file-rules'

@Injectable()
@Dependencies(getRepositoryToken(IdeaEntity))
export class IdeasService {
  constructor(ideasRepository) {
    this.ideasRepository = ideasRepository
  }

  baseQuery() {
    return this.ideasRepository
      .createQueryBuilder('idea')
      .leftJoinAndSelect('idea.user', 'user')
  }

  async findAll() {
    const ideas = await this.baseQuery()
      .orderBy('idea.created_at', 'DESC')
      .addOrderBy('idea.id', 'DESC')
      .getMany()

    return this.attachCounts(ideas)
  }

  async findOne(id) {
    const idea = await this.baseQuery().where('idea.id = :id', { id }).getOne()
    if (!idea) {
      throw new NotFoundException({ message: 'Ide tidak ditemukan.' })
    }

    const [withCount] = await this.attachCounts([idea])
    return withCount
  }

  async create(user, dto, files) {
    validateFiles(files)

    const data = {
      user_id: user.id,
      judul: dto.judul,
      kategori: dto.kategori,
      ringkasan: dto.ringkasan,
    }

    const gambar = files?.gambar?.[0]
    const dokumen = files?.dokumen?.[0]
    if (gambar) data.gambar = saveFile(gambar, 'gambar')
    if (dokumen) data.dokumen = saveFile(dokumen, 'dokumen')

    const saved = await this.ideasRepository.save(this.ideasRepository.create(data))
    return this.findOne(saved.id)
  }

  async update(user, id, dto, files) {
    const idea = await this.findOne(id)

    if (idea.user_id !== user.id) {
      throw new ForbiddenException({ message: 'Anda tidak berhak mengubah ide ini' })
    }

    validateFiles(files)

    const data = {
      judul: dto.judul,
      kategori: dto.kategori,
      ringkasan: dto.ringkasan,
    }

    const gambar = files?.gambar?.[0]
    const dokumen = files?.dokumen?.[0]

    if (gambar) {
      data.gambar = saveFile(gambar, 'gambar')
      deleteFile(idea.gambar) // hapus gambar lama
    }
    if (dokumen) {
      data.dokumen = saveFile(dokumen, 'dokumen')
      deleteFile(idea.dokumen) // hapus dokumen lama
    }

    await this.ideasRepository.update(id, data)
    return this.findOne(id)
  }

  async remove(user, id) {
    const idea = await this.findOne(id)

    if (idea.user_id !== user.id && user.role !== 'admin') {
      throw new ForbiddenException({ message: 'Anda tidak berhak menghapus ide ini' })
    }

    deleteFile(idea.gambar)
    deleteFile(idea.dokumen)
    await this.ideasRepository.delete(id)

    return { message: 'Ide berhasil dihapus' }
  }

  async updateStatus(user, id, dto) {
    if (user.role !== 'admin') {
      throw new ForbiddenException({ message: 'Hanya admin yang boleh mengubah status' })
    }

    await this.findOne(id)
    await this.ideasRepository.update(id, { status: dto.status })
    return this.findOne(id)
  }

  // Mengembalikan path absolut file, atau 404 jika tidak ada
  async getFilePath(id, field) {
    const idea = await this.findOne(id)
    const rel = idea[field]

    if (!rel || !fileExists(rel)) {
      throw new NotFoundException({
        message: field === 'gambar' ? 'Gambar tidak ditemukan' : 'Dokumen tidak ditemukan',
      })
    }

    return absPath(rel)
  }

  async attachCounts(ideas) {
    const rows = await this.ideasRepository.manager.query(
      'SELECT idea_id, COUNT(*) AS total FROM comments GROUP BY idea_id',
    )
    const counts = new Map(rows.map((r) => [Number(r.idea_id), Number(r.total)]))

    for (const idea of ideas) {
      idea.comments_count = counts.get(idea.id) || 0
    }
    return ideas
  }
}