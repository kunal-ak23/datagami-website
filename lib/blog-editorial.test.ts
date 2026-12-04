import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseBlogEditorial, blogDateInput } from './blog-editorial'

const now = new Date('2026-12-04T10:00:00+05:30')
test('preserves a publication date and omitted fields during an ordinary edit', () => {
  const original = new Date('2026-11-01T18:30:00Z')
  const result = parseBlogEditorial({ status: 'PUBLISHED' }, original, now)
  assert.equal(result.publishedAt, original)
  assert.equal(Object.hasOwn(result, 'authorName'), false)
  assert.equal(blogDateInput(original), '2026-11-02')
})
test('handles first publish, drafts, and an explicit Indian date', () => {
  assert.equal(parseBlogEditorial({ status: 'DRAFT' }, null, now).publishedAt, null)
  assert.equal(parseBlogEditorial({ status: 'PUBLISHED' }, null, now).publishedAt, now)
  const result = parseBlogEditorial({ status: 'PUBLISHED', publishedAt: '2026-11-02', authorName: ' Kunal Sharma ', authorRole: 'CTO, Datagami' }, null, now)
  assert.equal(result.publishedAt?.toISOString(), '2026-11-01T18:30:00.000Z')
  assert.equal(result.authorName, 'Kunal Sharma')
  assert.equal(result.authorRole, 'CTO, Datagami')
})
test('rejects invalid dates, future publishing, and invalid author fields', () => {
  for (const publishedAt of ['2026-02-30', 'invalid', '2026-12-05', 123]) {
    assert.throws(() => parseBlogEditorial({ publishedAt }, null, now))
  }
  assert.throws(() => parseBlogEditorial({ authorName: 123 }))
  assert.throws(() => parseBlogEditorial({ authorName: 'a'.repeat(121) }))
  assert.equal(parseBlogEditorial({ authorRole: ' ' }).authorRole, null)
})
