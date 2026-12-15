// Bentuk response sama dengan API Laravel: path file disembunyikan,
// diganti gambar_url dan dokumen_url
export function presentIdea(idea, base) {
  const { gambar, dokumen, user, ...rest } = idea

  return {
    ...rest,
    user: user ? { id: user.id, name: user.name } : undefined,
    gambar_url: gambar ? `${base}/api/ideas/${idea.id}/gambar` : null,
    dokumen_url: dokumen ? `${base}/api/ideas/${idea.id}/dokumen` : null,
  }
}