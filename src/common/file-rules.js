import { extname } from 'path'
import { unprocessable } from './errors'

const RULES = {
  gambar: {
    label: 'Gambar',
    exts: ['jpg', 'jpeg', 'png'],
    mimes: ['image/jpeg', 'image/png'],
    maxKb: 2048,
  },
  dokumen: {
    label: 'Dokumen',
    exts: ['pdf', 'doc', 'docx'],
    mimes: null,
    maxKb: 5120,
  },
}

// Validasi file hasil upload, error dilempar sebagai 422
export function validateFiles(files) {
  const errors = {}

  for (const field of Object.keys(RULES)) {
    const file = files?.[field]?.[0]
    if (!file) continue

    const rule = RULES[field]
    const ext = extname(file.originalname).replace('.', '').toLowerCase()
    const messages = []

    if (!rule.exts.includes(ext) || (rule.mimes && !rule.mimes.includes(file.mimetype))) {
      messages.push(`${rule.label} harus berformat ${rule.exts.join(', ')}.`)
    }
    if (file.size > rule.maxKb * 1024) {
      messages.push(`${rule.label} tidak boleh lebih dari ${rule.maxKb / 1024} MB.`)
    }
    if (messages.length) errors[field] = messages
  }

  if (Object.keys(errors).length) throw unprocessable(errors)
}