import { stat } from 'node:fs/promises'
import path from 'node:path'

/** Exclude missing local media and logo placeholders from the public gallery. */
export async function isAvailableGalleryMedia(src: string): Promise<boolean> {
  if (!src) return false
  if (!src.startsWith('/')) return /^https?:\/\//i.test(src)
  if (src.startsWith('//')) return false

  try {
    const pathname = decodeURIComponent(src.split(/[?#]/)[0])
    if (pathname.startsWith('/images/logo/')) return false
    const root = path.resolve(process.cwd(), 'public')
    const file = path.resolve(root, `.${pathname}`)
    if (!file.startsWith(`${root}${path.sep}`)) return false
    const info = await stat(file)
    return info.isFile() && info.size > 0
  } catch {
    return false
  }
}
