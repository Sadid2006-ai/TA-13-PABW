import 'dotenv/config'
import mysql from 'mysql2/promise'
import { hash } from 'bcryptjs'

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  })

  const password = await hash('password123', 10)

  await conn.execute(
    `INSERT INTO users (name, email, password, role, created_at, updated_at)
     VALUES (?, ?, ?, 'admin', NOW(), NOW())
     ON DUPLICATE KEY UPDATE role = 'admin'`,
    ['Admin Kolaborasa', 'admin@kolaborasa.test', password],
  )

  console.log('Admin siap: admin@kolaborasa.test / password123')
  await conn.end()
}

main().catch((err) => {
  console.error('Gagal membuat admin:', err.message)
  process.exit(1)
})