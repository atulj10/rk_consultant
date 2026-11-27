export function withPlaceholder(link) {
  return link?.placeholder ? '#' : link?.href || '#'
}
