# Barrio Bisquertt

[AVX Astro Standard 1.0 · arquitectura, pruebas y publicación](docs/ESTANDAR.md) es la guía vigente.

Sitio público estático de Barrio Bisquertt, construido con Astro 7. Publica directorio de comercios, historias, noticias, eventos, patrimonio y categorías para visitantes, vecinos y organizaciones. Las páginas se generan desde JSON validado en src/content.config.ts; no hay backend propio, base de datos, cuentas ni API de aplicación.

## Arquitectura breve

Barrio Bisquertt. Editar JSON de las seis colecciones en src/content y medios en public/assets. Usar un id único, slug, ruta, fechas y campos que exige src/content.config.ts. Los metadatos source, draft y archived registran importación y son opcionales. Toda entrada se publica. Guardar borradores fuera de las colecciones. Revisar HTML mediante src/lib/editorial.ts y el resultado renderizado. scripts/history contiene texto histórico inerte. No regenerar desde data. El contacto corto solicita devolución por correo, sin suscripción. Descartar el endpoint histórico FormSubmit al configurar el despliegue. npm run verify incluye el chequeo de dist, node:test y filtros reales.

## Inicio rápido

Usar Node 24.22.1, npm ci, npm run dev y npm run verify. Revisar dist con npm run preview.

## Documentación

[docs/README.md](docs/README.md) es el índice IA First: producto, arquitectura, datos, rutas, integraciones, seguridad, operación, deuda, riesgos y guía para agentes. [docs/DISCREPANCIAS_Y_DECISIONES.md](docs/DISCREPANCIAS_Y_DECISIONES.md) conserva conflictos y decisiones editoriales; [docs/MAPA_RUTAS.md](docs/MAPA_RUTAS.md) describe el mirror histórico, no las rutas garantizadas por Astro.

## Estado conocido

La réplica base funciona como sitio estático. Hosting, TLS y monitoreo productivo no están determinados desde este repositorio. La ruta /auditoria fue retirada del sitio público; el sitio genera sitemap.xml, robots.txt y 404.html con URL canónica https://barriobisquertt.cl. Los cuerpos HTML migrados se insertan en páginas de detalle; revisar su procedencia antes de publicar cambios. El código y el build son la fuente final de verdad para cualquier modificación.
