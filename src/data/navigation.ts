export const navigationItems = [
  { label: 'Inicio', href: '/', activePrefixes: ['/'] },
  { label: 'Directorio', href: '/directorio', activePrefixes: ['/directorio'] },
  { label: 'Historias', href: '/blog', activePrefixes: ['/blog', '/post'] },
  { label: 'Noticias', href: '/noticias', activePrefixes: ['/noticias'] },
  { label: 'Patrimonio', href: '/patrimonio', activePrefixes: ['/patrimonio'] },
] as const;
