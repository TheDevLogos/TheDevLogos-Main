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

## Formulario y cotizador

El formulario de contacto prepara un mensaje de WhatsApp para +52 639 177 3234. El visitante revisa y envía el mensaje. No se usa Formspree ni se almacenan los datos de contacto.

El simulador de cuatro pasos permite seleccionar una de nueve soluciones, añadir módulos mediante drag and drop o botones accesibles, definir escala/plazo y revisar el resumen para WhatsApp. La selección vive únicamente en memoria y se borra al recargar.

`public/quote-model.js` centraliza soluciones, rangos, módulos, escalas y recomendaciones deterministas. No llama a un servicio de IA. Sus nuevas tarifas son referencias comerciales orientativas que pueden ajustarse en ese archivo; el precio final requiere diagnóstico y propuesta formal. El total es antes de IVA y excluye hardware, hosting, dominios, licencias, cuotas de tiendas y comisiones/servicios de terceros. La escala multiplica base y módulos. Todos los precios base, topes y módulos se redujeron 30%. El precio sugerido se interpola dentro del rango con la fórmula: mínimo + (máximo − mínimo) × (0.15 + 0.5 × dificultad + 0.3 × urgencia). Dificultad: sencilla=0, intermedia=0.5, alta=1; urgencia: flexible=0, tres meses=0.5, lo antes posible=1. Los importes finales se redondean a pesos. Android e iOS contemplan al menos 45 días naturales de gestión y aprobación en tiendas adicionales al desarrollo, sin reducir ese periodo por urgencia. El servicio de pasarela ya incluye su integración básica de cobros y no duplica ese módulo.

Servicios añadidos: aplicaciones Android e iOS, SIG, CRM, ERP, sistemas comerciales, configuración TPV y pasarelas. Los precios de servicios digitales anteriores se conservan en un desplegable.

Validación sin dependencias:

```sh
node --test tests/quote-model.test.cjs
node --check public/quote.js
node --check public/app.js
```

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
- Página web sencilla — desde $210 MXN.
- Menú digital — $350 a $630 MXN.
- Base de datos / registro digital — $420 a $700 MXN.
- Dashboard interactivo — $630 a $1,050 MXN.
- Aplicación web básica — $700 a $1,260 MXN.
- Investigación de mercado / análisis — $840 a $1,400 MXN.
- Diseño de logotipo — $560 a $1,050 MXN.
- Manual de identidad — $840 a $1,400 MXN.
- Manuales de organización y procesos — $1,050 a $1,750 MXN.
- Informe estadístico / analítico — $840 a $1,750 MXN.

Paquetes combinados:
- BD + Dashboard — desde $1,050 MXN.
- Logo + Manual de identidad — desde $1,260 MXN.
- Investigación + Dashboard + Reporte — desde $1,400 MXN.
- Solución integral personalizada — desde $1,750 MXN.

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

