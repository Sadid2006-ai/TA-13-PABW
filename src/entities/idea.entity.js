import { EntitySchema } from 'typeorm'

export const IdeaEntity = new EntitySchema({
  name: 'Idea',
  tableName: 'ideas',
  columns: {
    id: { type: Number, primary: true, generated: true },
    user_id: { type: Number },
    judul: { type: String, length: 255 },
    kategori: { type: String, length: 100 },
    ringkasan: { type: 'text' },
    gambar: { type: String, length: 255, nullable: true },
    dokumen: { type: String, length: 255, nullable: true },
    status: { type: String, length: 20, default: 'Diajukan' },
    created_at: { type: Date, createDate: true },
    updated_at: { type: Date, updateDate: true },
  },
  relations: {
    user: {
      type: 'many-to-one',
      target: 'User',
      joinColumn: { name: 'user_id' },
      onDelete: 'CASCADE',
      inverseSide: 'ideas',
    },
    comments: { type: 'one-to-many', target: 'Comment', inverseSide: 'idea' },
  },
})