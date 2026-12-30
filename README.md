# Impulse Studio · Sitio web

Sitio estático en español e inglés (HTML, CSS y JavaScript, sin dependencias). Se publica con GitHub Pages en <https://impulsestudio.cl>.

- `CHANGELOG.md`: qué cambió en cada versión.
- `PENDIENTES.md`: lo que falta decidir o confirmar.
- `supabase/README-CORREOS.md`: cómo funciona el formulario y cómo se actualiza su servidor.

## Cómo editar lo más común

| Quiero cambiar… | Archivo |
|---|---|
| Precios, planes, servicios, qué incluye cada uno y mantenciones | `config/precios.js` |
| Preguntas frecuentes y fundadores | `config/contenido.js` |
| Condiciones comerciales y privacidad | `config/legales.js` |
| Proyectos que se muestran | `config/galeria.js` |
| Correo, WhatsApp, datos de la empresa, dominio, redes, agenda | `config/sitio.js` |
| Título para Google, textos en inglés y mensajes de la interfaz | `config/textos.js` |
| Rangos de presupuesto del formulario | `config/cotizador.js` → `presupuestos` |
| Fechas de Navidad | `config/navidad.js` |
| Colores, letras y espacios | `assets/css/` (menos `sitio.css`, que se genera) |

Todo texto visible se escribe como `{ es: '…', en: '…' }`. Un campo vacío se oculta.

Después de editar, desde la carpeta del sitio:

```bash
node herramientas/generar.js            # siempre
node herramientas/catalogo-webpay.cjs   # solo si cambiaron precios o servicios
```

El primero actualiza la portada, las condiciones, la privacidad, el mapa del sitio y los estilos. El segundo copia los precios a las funciones de Supabase, que hay que volver a desplegar (ver `supabase/README-CORREOS.md`).

## Los precios viven en un solo lugar

`config/precios.js` alimenta los planes, el cotizador, el formulario, WhatsApp, los correos, las condiciones y los datos para Google. No escribas un precio en otro archivo. Las preguntas frecuentes son la excepción: si una menciona un monto, revísala.

## Estructura

```
index.html            Portada (los bloques entre marcas «:inicio» y «:fin» se generan)
condiciones/          Condiciones comerciales (generada)
privacidad/           Política de privacidad (generada)
experiencia-360/      Solo redirige a los planes
proyectos/            Tres páginas conceptuales antiguas, fuera de Google
config/               Contenido editable
assets/css, js, img   Estilos, lógica e imágenes
herramientas/         Generadores; el navegador no los usa
supabase/             Servidor del formulario y de los pagos
```

## Publicar

1. Abre GitHub Desktop y revisa que la rama sea la correcta.
2. Presiona **Push origin**. La rama `main` es la que se publica.
3. En uno o dos minutos los cambios están en <https://impulsestudio.cl>.
4. Comprueba la portada, un cambio de idioma y una solicitud de prueba.

No borres `CNAME` (conecta el dominio) ni `.nojekyll`.

## Volver a una versión anterior

Antes de cada versión grande queda una etiqueta en Git: `v6-respaldo` guarda el sitio completo tal como estaba antes de la V7, incluida la antigua Experiencia 360°.

## Pagos

El botón de Webpay depende del servidor. Para aceptar anticipos, primero se valida una orden real de $50 y después se habilitan las ventas en Supabase. Consulta [WEBPAY.md](WEBPAY.md).

## Medición

Sin `analitica.ga4Id` en `config/sitio.js` no se carga nada externo ni se mide la visita. Si se activa, hay que actualizar antes la política de privacidad.
