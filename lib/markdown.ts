/**
 * A small Markdown renderer for the file-based articles in content/articles. It supports only what the
 * articles use, so it needs no extra dependency:
 *
 *   ## and ### headings (with ids), paragraphs, "-" and "1." lists (one level), > blockquotes,
 *   GFM pipe tables, **bold**, *italic*, [links](url), and raw HTML blocks that start a line with
 *   <figure or <div and end at the next blank line.
 *
 * Article files are written by the team and committed to the repo; they are trusted input.
 */

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttr = (s: string) => escapeHtml(s).replace(/"/g, '&quot;')

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function inline(text: string): string {
  let out = escapeHtml(text)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
    const url = href.replace(/&amp;/g, '&')
    const external = /^https?:\/\//.test(url)
    return `<a href="${escapeAttr(url)}"${external ? ' rel="noopener"' : ''}>${label}</a>`
  })
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>')
  return out
}

const isTableSep = (line: string) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line)
const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim())

export function renderMarkdown(src: string): string {
  const lines = src.replace(/\r\n/g, '\n').split('\n')
  const html: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }
    // Raw HTML block: copied through untouched until the next blank line.
    if (/^<(figure|div|svg|aside|table)\b/.test(line)) {
      const block: string[] = []
      while (i < lines.length && lines[i].trim()) block.push(lines[i++])
      html.push(block.join('\n'))
      continue
    }
    const h = line.match(/^(#{2,4})\s+(.*)$/)
    if (h) {
      const depth = h[1].length
      const text = inline(h[2].trim())
      html.push(`<h${depth} id="${slugify(text)}">${text}</h${depth}>`)
      i++
      continue
    }
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) rows.push(cells(lines[i++]))
      html.push(
        `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`,
      )
      continue
    }
    if (/^>\s?/.test(line)) {
      const quote: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ''))
      html.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`)
      continue
    }
    const ul = /^\s*[-*]\s+/
    const ol = /^\s*\d+\.\s+/
    if (ul.test(line) || ol.test(line)) {
      const ordered = ol.test(line)
      const re = ordered ? ol : ul
      const items: string[] = []
      while (i < lines.length && lines[i].trim()) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, ''))
        else if (/^\s+\S/.test(lines[i]) && items.length) items[items.length - 1] += ' ' + lines[i].trim()
        else break
        i++
      }
      const tag = ordered ? 'ol' : 'ul'
      html.push(`<${tag}>${items.map((it) => `<li>${inline(it)}</li>`).join('')}</${tag}>`)
      continue
    }
    const para: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4})\s/.test(lines[i]) &&
      !/^<(figure|div|svg|aside|table)\b/.test(lines[i]) &&
      !ul.test(lines[i]) &&
      !ol.test(lines[i]) &&
      !/^>\s?/.test(lines[i])
    )
      para.push(lines[i++].trim())
    html.push(`<p>${inline(para.join(' '))}</p>`)
  }
  return html.join('\n')
}
