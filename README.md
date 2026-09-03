# The Dev Logos — Cloudflare Pages

Landing page estática, responsive y sin dependencias, preparada para:

- GitHub como repositorio.
- Cloudflare Pages como hosting.
- HTTPS/SSL administrado por Cloudflare.
- Dominio personalizado.
- Cloudflare Web Analytics.
- Cloudflare Turnstile (opcional).
- Formspree o Cloudflare Functions para formularios.
- Supabase/Resend para proyectos que requieran backend y correo transaccional.

## Estructura

```text
the-dev-logos-cloudflare-pages/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── 404.html
│   ├── robots.txt
│   ├── sitemap.xml
│   └── _headers
├── .gitignore
└── README.md
```

## Antes de publicar

Busca y reemplaza en `public/index.html`, `public/robots.txt` y `public/sitemap.xml`:

- `TU-DOMINIO.com`
- `TU_FORM_ID`

También sustituye los enlaces `#` del portafolio por URLs reales y agrega tus páginas definitivas de Aviso de Privacidad y Términos.

## Publicar desde GitHub en Cloudflare Pages

1. Crea un repositorio en GitHub, por ejemplo `the-dev-logos-web`.
2. Sube el contenido completo de esta carpeta.
3. En Cloudflare entra a **Workers & Pages**.
4. Crea una nueva aplicación de **Pages**.
5. Selecciona **Import an existing Git repository**.
6. Conecta el repositorio de GitHub.
7. Usa estas opciones:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: `exit 0` (también puede quedar vacío para este sitio estático)
   - Build output directory: `public`
   - Root directory: dejar vacío
8. Guarda y despliega.
9. Cloudflare asignará inicialmente un dominio `*.pages.dev`.
10. En **Custom domains**, conecta tu dominio definitivo.

Cada nuevo push a `main` volverá a desplegar el sitio.

## SSL

Cuando el dominio esté correctamente conectado a Cloudflare, Pages servirá el sitio mediante HTTPS. El archivo `_headers` incluido añade políticas básicas de seguridad a los recursos estáticos.

## Formulario

Actualmente `public/index.html` contiene:

```text
https://formspree.io/f/TU_FORM_ID
```

Reemplaza `TU_FORM_ID` por el ID real del formulario.

Más adelante puede migrarse a:

- Cloudflare Pages Functions / Workers.
- Supabase Edge Functions.
- Resend para correo transaccional.

Nunca coloques claves privadas dentro de `app.js` o `index.html`.

## Correo profesional sugerido

Para el dominio de The Dev Logos puedes combinar:

- Cloudflare Email Routing para alias entrantes.
- Zoho Mail si necesitas buzones completos y el plan disponible aplica a tu región.
- Resend para mensajes automáticos enviados por sistemas y formularios.

Configura SPF, DKIM y DMARC antes de utilizar correo de producción.

## Cloudflare Web Analytics

Después del despliegue puedes activar Web Analytics desde el panel del proyecto para medir tráfico sin tener que modificar la aplicación.

## Turnstile

Para formularios públicos de producción conviene agregar Cloudflare Turnstile antes de conectarlos a un backend propio.

## Seguridad

El paquete incluye `_headers` con:

- `X-Content-Type-Options`
- `X-Frame-Options`
- `Referrer-Policy`
- `Permissions-Policy`

No se incluyen claves API, tokens ni contraseñas.


## Servicios y precios incluidos

La landing incluye ahora una sección comercial de precios con:
- Página web sencilla — desde $300 MXN.
- Menú digital — $500 a $900 MXN.
- Base de datos / registro digital — $600 a $1,000 MXN.
- Dashboard interactivo — $900 a $1,500 MXN.
- Aplicación web básica — $1,000 a $1,800 MXN.
- Investigación de mercado / análisis — $1,200 a $2,000 MXN.
- Diseño de logotipo — $800 a $1,500 MXN.
- Manual de identidad — $1,200 a $2,000 MXN.
- Manuales de organización y procesos — $1,500 a $2,500 MXN.
- Informe estadístico / analítico — $1,200 a $2,500 MXN.

Paquetes combinados:
- BD + Dashboard — desde $1,500 MXN.
- Logo + Manual de identidad — desde $1,800 MXN.
- Investigación + Dashboard + Reporte — desde $2,000 MXN.
- Solución integral personalizada — desde $2,500 MXN.

Los precios se presentan como referencias sujetas a alcance, complejidad, integraciones y tiempo de entrega.


## Redes sociales y WhatsApp

La landing está conectada a:

- Facebook: https://www.facebook.com/thedevlogos
- WhatsApp empresarial: +52 639 177 3234

Se agregaron:
- Icono de Facebook en header.
- Icono de WhatsApp en header.
- Botón principal de cotización por WhatsApp.
- Botón de WhatsApp en la sección de contacto.
- Enlaces Facebook y WhatsApp en footer.
- Botón flotante de WhatsApp durante toda la navegación.

El mensaje inicial configurado es:
`Hola The Dev Logos, quiero cotizar un proyecto digital. ¿Me pueden apoyar?`
