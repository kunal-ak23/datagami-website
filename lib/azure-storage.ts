import { BlobServiceClient, BlobSASPermissions, SASProtocol } from '@azure/storage-blob'

function getBlobServiceClient() {
  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING
  if (!connectionString) throw new Error('Media storage is not configured')
  return BlobServiceClient.fromConnectionString(connectionString)
}

export const MEDIA_CONTAINERS = ['blog-images', 'gallery', 'testimonials', 'og-images'] as const
export type ContainerName = typeof MEDIA_CONTAINERS[number]

function newBlob(fileName: string, container: ContainerName) {
  const safeName = fileName.split(/[\\/]/).pop()!.replace(/[^a-zA-Z0-9._-]/g, '-').slice(-120) || 'media'
  return getBlobServiceClient().getContainerClient(container).getBlockBlobClient(`${crypto.randomUUID()}-${safeName}`)
}

/** Grant an authenticated admin create/write access to one new blob for ten minutes. */
export async function createUploadUrl(fileName: string, container: ContainerName) {
  const blob = newBlob(fileName, container)
  const uploadUrl = await blob.generateSasUrl({
    permissions: BlobSASPermissions.parse('cw'),
    startsOn: new Date(Date.now() - 60_000),
    expiresOn: new Date(Date.now() + 10 * 60_000),
    protocol: SASProtocol.Https,
  })
  return { uploadUrl, url: blob.url }
}

export async function uploadToAzure(
  file: Buffer,
  fileName: string,
  container: ContainerName,
  contentType: string
): Promise<string> {
  const blockBlobClient = newBlob(fileName, container)

  await blockBlobClient.upload(file, file.length, {
    blobHTTPHeaders: { blobContentType: contentType, blobCacheControl: 'public, max-age=31536000, immutable' },
  })

  return blockBlobClient.url
}

export async function deleteFromAzure(blobUrl: string): Promise<void> {
  const blobServiceClient = getBlobServiceClient()
  const url = new URL(blobUrl)
  if (url.origin !== new URL(blobServiceClient.url).origin) return
  const pathParts = url.pathname.split('/').filter(Boolean)
  const containerName = pathParts[0]
  if (!MEDIA_CONTAINERS.includes(containerName as ContainerName)) return
  const blobName = decodeURIComponent(pathParts.slice(1).join('/'))
  if (!blobName) return

  const containerClient = blobServiceClient.getContainerClient(containerName)
  const blockBlobClient = containerClient.getBlockBlobClient(blobName)
  await blockBlobClient.deleteIfExists()
}
