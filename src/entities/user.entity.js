import { EntitySchema } from 'typeorm'

export const UserEntity = new EntitySchema({
  name: 'User',
  tableName: 'users',
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, length: 255 },
    email: { type: String, length: 255, unique: true },
    password: { type: String, length: 255 },
    role: { type: String, length: 20, default: 'user' },
    created_at: { type: Date, createDate: true },
    updated_at: { type: Date, updateDate: true },
  },
  relations: {
    ideas: { type: 'one-to-many', target: 'Idea', inverseSide: 'user' },
    comments: { type: 'one-to-many', target: 'Comment', inverseSide: 'user' },
  },
})