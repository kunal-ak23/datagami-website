/** Editorial bylines are independent of the administrator who owns a post. */
export function parseBlogEditorial(
  input: Record<string, unknown>,
  existingPublishedAt: Date | null = null,
  now = new Date(),
) {
  const fields = { authorName: 120, authorRole: 120, featuredImageAlt: 255, imageCaption: 500 } as const
  const result: { authorName?: string | null; authorRole?: string | null; featuredImageAlt?: string | null; imageCaption?: string | null; publishedAt: Date | null } = { publishedAt: existingPublishedAt }
  for (const [key, limit] of Object.entries(fields) as [keyof typeof fields, number][]) {
    if (input[key] === undefined) continue
    if (typeof input[key] !== 'string') throw new Error(`${key} must be text`)
    const value = input[key].trim()
    if (value.length > limit) throw new Error(`${key} must be ${limit} characters or fewer`)
    result[key] = value || null
  }
  if (input.publishedAt !== undefined && input.publishedAt !== '') {
    if (typeof input.publishedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(input.publishedAt)) {
      throw new Error('Publication date must use YYYY-MM-DD')
    }
    const date = new Date(`${input.publishedAt}T00:00:00+05:30`)
    const localDate = new Date(date.getTime() + 330 * 60_000)
    if (!Number.isFinite(date.getTime()) || localDate.toISOString().slice(0, 10) !== input.publishedAt) {
      throw new Error('Publication date is invalid')
    }
    if (date > now) throw new Error('Future dates are not supported. Save a draft instead.')
    result.publishedAt = date
  }
  if (input.status === 'PUBLISHED' && !result.publishedAt) result.publishedAt = now
  return result
}

export function blogDateInput(date: Date | null): string {
  return date ? new Date(date.getTime() + 330 * 60_000).toISOString().slice(0, 10) : ''
}
