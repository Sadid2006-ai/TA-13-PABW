import { existsSync, mkdirSync, unlinkSync, writeFileSync } from 'fs'
import { extname, join } from 'path'
import { randomUUID } from 'crypto'

// Folder private di luar folder publik, hanya bisa dibuka lewat endpoint
const ROOT = join(process.cwd(), 'storage')

export function saveFile(file, folder) {
  const dir = join(ROOT, folder)
  mkdirSync(dir, { recursive: true })
  const name = `${randomUUID()}${extname(file.originalname).toLowerCase()}`
  writeFileSync(join(dir, name), file.buffer)
  return `${folder}/${name}`
}

export function absPath(relPath) {
  return join(ROOT, relPath)
}

export function fileExists(relPath) {
  return Boolean(relPath) && existsSync(absPath(relPath))
}

export function deleteFile(relPath) {
  if (fileExists(relPath)) unlinkSync(absPath(relPath))
}