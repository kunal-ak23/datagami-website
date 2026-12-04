'use client'

/** Upload directly to Azure; only the small authorization request passes through Vercel. */
export async function uploadMedia(file: File, container: string): Promise<string> {
  const maxSize = file.type.startsWith('video/') ? 100 * 1024 * 1024 : 10 * 1024 * 1024
  if (file.size > maxSize) throw new Error(file.type.startsWith('video/') ? 'Video must be under 100MB' : 'Image must be under 10MB')
  const authorization = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileName: file.name, contentType: file.type, size: file.size, container }),
  })
  const data = await authorization.json()
  if (!authorization.ok) throw new Error(data.error || 'Unable to authorize upload')
  const uploaded = await fetch(data.uploadUrl, {
    method: 'PUT',
    headers: {
      'x-ms-blob-type': 'BlockBlob',
      'Content-Type': file.type,
      'x-ms-blob-cache-control': 'public, max-age=31536000, immutable',
    },
    body: file,
  })
  if (!uploaded.ok) throw new Error('Media upload failed. Please try again.')
  return data.url
}

/** Generate a poster so a newly uploaded video can appear in the gallery grid. */
export function createVideoPoster(file: File): Promise<File> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video')
    const objectUrl = URL.createObjectURL(file)
    let settled = false
    const finish = (poster?: File) => {
      if (settled) return
      settled = true
      clearTimeout(timeout)
      video.onloadeddata = null
      video.onseeked = null
      video.onerror = null
      video.removeAttribute('src')
      video.load()
      URL.revokeObjectURL(objectUrl)
      if (poster) resolve(poster)
      else reject(new Error('Cannot read this video. Please use an MP4 or WebM video supported by your browser.'))
    }
    const timeout = setTimeout(() => finish(), 20_000)
    const capture = () => {
      if (settled || !video.videoWidth || !video.videoHeight) return
      const canvas = document.createElement('canvas')
      const scale = Math.min(1, 960 / Math.max(video.videoWidth, video.videoHeight))
      canvas.width = Math.round(video.videoWidth * scale)
      canvas.height = Math.round(video.videoHeight * scale)
      const context = canvas.getContext('2d')
      if (!context) return finish()
      context.drawImage(video, 0, 0, canvas.width, canvas.height)
      canvas.toBlob((blob) => finish(blob ? new File([blob], `${file.name}-poster.jpg`, { type: 'image/jpeg' }) : undefined), 'image/jpeg', 0.85)
    }
    video.preload = 'auto'
    video.muted = true
    video.playsInline = true
    video.onloadeddata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0.2) video.currentTime = Math.min(1, video.duration / 2)
      else capture()
    }
    video.onseeked = capture
    video.onerror = () => finish()
    video.src = objectUrl
  })
}
