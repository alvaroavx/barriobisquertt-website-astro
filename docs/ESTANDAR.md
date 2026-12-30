# AVX Astro Standard 1.0 · operación local

Barrio Bisquertt. Editar JSON de las seis colecciones en src/content y medios en public/assets. Usar un id único, slug, ruta, fechas y campos que exige src/content.config.ts. Los metadatos source, draft y archived registran importación y son opcionales. Toda entrada se publica. Guardar borradores fuera de las colecciones. Revisar HTML mediante src/lib/editorial.ts y el resultado renderizado. scripts/history contiene texto histórico inerte. No regenerar desde data. El contacto corto solicita devolución por correo, sin suscripción. Descartar el endpoint histórico FormSubmit al configurar el despliegue. npm run verify incluye el chequeo de dist, node:test y filtros reales.

## Flujo

Node 24.22.1 y npm 11.19.1. npm ci, npm run dev, npm run check para tipos, npm run build para generar dist y npm run preview para revisarlo. npm test prueba la última compilación. npm run verify encadena tipos, build, validación y pruebas. Usar Chrome local con CHROME_BIN o npx playwright install chromium. Las pruebas simulan el proveedor y bloquean tráfico externo. Revisar además el diseño en anchos 320, 390, 640, 768, 1280 y 1440 con y sin movimiento, teclado y zoom.

El contenido aprobado y las rutas se preservan. Publicar solo dist después de revisión y autorización. En Pages elegir raíz del repositorio, npm run build y salida dist. Confirmar cabeceras, 404, rutas profundas, recursos y formularios. Revertir al artefacto anterior y la versión compatible del Worker si hay regresión. No subir archivos de entorno, node_modules, history ni .astro. Verificar posibles despliegues automáticos antes de push.

## Contacto y privacidad

ContactGate.astro lee solo PUBLIC_CONTACT_FORM_ENDPOINT y PUBLIC_TURNSTILE_SITE_KEY durante el build. Sin ambas variables se mantiene el canal directo. El contrato de worker/index.mjs recibe POST /contact con email, token y website vacío, más name y message salvo en modalidad short. Devuelve 202 y accepted únicamente tras messageId. No registrar datos. Revisar worker/policy.json. Copiar worker/wrangler.jsonc a worker/wrangler.private.jsonc local. Sustituir marcadores .invalid con un destino verificado y un remitente autenticado. Configurar TO, FROM y SECRET como secretos del Worker. Comprobar aislamiento, hostname, acción, límites y desactivar Email preview. REQUIRE_CONTACT=1 npm run verify exige configuración pública. Confirmar recepción con un buzón controlado en una prueba autorizada antes de declarar operativo.

Mantener dominios, secretos y estilos propios. Para mejoras comunes comparar versiones y contrato, aplicar un cambio por vez, actualizar lock y ejecutar verificación antes de propagar. Conservar el resultado visual. Los documentos anteriores sobre demos, migraciones, versiones y pruebas quedan como antecedentes donde discrepen con esta guía.
