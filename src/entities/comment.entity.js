import { EntitySchema } from 'typeorm'

export const CommentEntity = new EntitySchema({
  name: 'Comment',
  tableName: 'comments',
  columns: {
    id: { type: Number, primary: true, generated: true },
    idea_id: { type: Number },
    user_id: { type: Number },
    isi: { type: 'text' },
    created_at: { type: Date, createDate: true },
    updated_at: { type: Date, updateDate: true },
  },
  relations: {
    idea: {
      type: 'many-to-one',
      target: 'Idea',
      joinColumn: { name: 'idea_id' },
      onDelete: 'CASCADE',
      inverseSide: 'comments',
    },
    user: {
      type: 'many-to-one',
      target: 'User',
      joinColumn: { name: 'user_id' },
      onDelete: 'CASCADE',
      inverseSide: 'comments',
    },
  },
})