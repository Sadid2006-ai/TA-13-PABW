export function baseUrl(req) {
  return `${req.protocol}://${req.get('host')}`
}