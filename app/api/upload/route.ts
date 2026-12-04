import { auth } from '@/lib/auth'
import { createUploadUrl, MEDIA_CONTAINERS, uploadToAzure, type ContainerName } from '@/lib/azure-storage'
import { NextRequest, NextResponse } from 'next/server'

function validate(container: unknown, fileName: unknown, contentType: unknown, size: unknown) {
  if (!MEDIA_CONTAINERS.includes(container as ContainerName)) return 'Invalid container'
  if (typeof fileName !== 'string' || !fileName.trim()) return 'Missing file name'
  if (typeof contentType !== 'string' || !/^(image|video)\/[a-zA-Z0-9.+-]+$/.test(contentType)) return 'Please choose an image or video'
  const maxSize = contentType.startsWith('video/') ? 100 * 1024 * 1024 : 10 * 1024 * 1024
  if (typeof size !== 'number' || !Number.isFinite(size) || size <= 0 || size > maxSize) return 'File is empty or too large'
  return null
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    if (req.headers.get('content-type')?.includes('application/json')) {
      const body = await req.json()
      const error = validate(body.container, body.fileName, body.contentType, body.size)
      if (error) return NextResponse.json({ error }, { status: 400 })
      return NextResponse.json(await createUploadUrl(body.fileName, body.container), {
        headers: { 'Cache-Control': 'no-store' },
      })
    }
    // Keep small multipart uploads compatible with admin pages already open during rollout.
    const formData = await req.formData()
    const file = formData.get('file')
    const container = formData.get('container')
    if (!(file instanceof File)) return NextResponse.json({ error: 'Missing file' }, { status: 400 })
    const error = validate(container, file.name, file.type, file.size)
    if (error) return NextResponse.json({ error }, { status: 400 })
    const url = await uploadToAzure(Buffer.from(await file.arrayBuffer()), file.name, container as ContainerName, file.type)
    return NextResponse.json({ url })
  } catch (error) {
    // Do not log signed upload URLs or storage credentials.
    console.error('Media upload failed', error instanceof Error ? error.name : 'UnknownError')
    return NextResponse.json({ error: 'Upload failed. Please try again.' }, { status: 500 })
  }
}
