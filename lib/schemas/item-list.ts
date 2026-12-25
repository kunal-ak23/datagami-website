import { absUrl, graph } from '@/lib/seo'

export function generateItemListSchema(name: string, items: Array<{ name: string; href: string }>, path?: string) {
  return graph({
    '@type': 'ItemList',
    ...(path ? { '@id': `${absUrl(path)}#list` } : {}),
    name,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: absUrl(item.href),
    })),
  })
}
