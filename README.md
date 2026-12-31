# Impulse Studio · Sitio web

Sitio estático en español e inglés (HTML, CSS y JavaScript, sin dependencias). Se publica con GitHub Pages en <https://impulsestudio.cl>.

- `CHANGELOG.md`: qué cambió en cada versión.
- `PENDIENTES.md`: lo que falta decidir o confirmar.
- `WEBPAY.md`: cómo se activa y se opera el pago en línea.
- `supabase/README-CORREOS.md`: cómo funciona el formulario y cómo se actualiza su servidor.

## Cómo editar lo más común

| Quiero cambiar… | Archivo |
|---|---|
| Precios, planes, extras, qué incluye cada uno y mantenciones | `config/precios.js` |
| Preguntas frecuentes y fundadores | `config/contenido.js` |
| Proyectos de la portada y el caso de Solucar Más | `config/galeria.js` |
| Antes y después | `herramientas/comparador.html` |
| Condiciones comerciales y privacidad | `config/legales.js` |
| Páginas por rubro (joyerías y barberías) | `config/rubros.js` |
| Logo gratis para los primeros 5 clientes | `config/precios.js` → `logoGratis` |
| Correo, WhatsApp, datos de la empresa, redes y agenda | `config/sitio.js` |
| Título para Google, textos en inglés y mensajes de la interfaz | `config/textos.js` |
| Títulos y párrafos en español de la portada | `index.html`, fuera de las marcas «:inicio» y «:fin» |
| Colores, letras y espacios | `assets/css/rework.css` (portada), `legales.css` (condiciones y privacidad) y `cotizacion.css` |

Todo texto visible se escribe como `{ es: '…', en: '…' }`.

Después de editar, desde la carpeta del sitio:

```bash
node herramientas/generar.js            # siempre
node herramientas/catalogo-webpay.cjs   # solo si cambiaron precios o extras
```

El primero actualiza la portada, las demás páginas, los estilos y el mapa del sitio. El segundo copia los precios a la función `enviar-solicitud` de Supabase, que hay que volver a desplegar (ver `supabase/README-CORREOS.md`).

## Los precios viven en un solo lugar

`config/precios.js` alimenta los planes, el cotizador, el formulario, WhatsApp, los correos, el monto que cobra Webpay y los datos para Google. No escribas un precio en otro archivo. Las preguntas frecuentes son la excepción: si una menciona un monto, revísala.

Una cotización ya enviada conserva su precio aunque después cambie la lista.

## Estructura

```
index.html              Portada (los bloques entre marcas «:inicio» y «:fin» se generan)
proyectos/solucar-mas/  Solo redirige a la portada, que cuenta el caso
cotizacion/             Donde el cliente ve su cotización y la paga (generada, fuera de Google)
condiciones/            Condiciones comerciales (generada)
privacidad/             Política de privacidad (generada)
experiencia-360/        Solo redirige a los planes
config/                 Contenido editable
assets/                 Estilos, lógica, imágenes y videos
herramientas/           Generadores y pruebas; el navegador no los usa
selvatica/              Página conceptual que se abre en el visor. Se compila desde el repositorio Selvatica
                        con `npx vite build --base=/selvatica/`; no se edita aquí
supabase/               Servidor del formulario, las cotizaciones y los pagos
```

`assets/css/sitio.css` se genera: los cambios van en los otros archivos de esa carpeta.

## Publicar

1. Abre GitHub Desktop y revisa que la rama sea la correcta.
2. Presiona **Push origin**. La rama `main` es la que se publica.
3. En uno o dos minutos los cambios están en <https://impulsestudio.cl>.
4. Comprueba la portada, un cambio de idioma y una solicitud de prueba.

Si subes archivos desde la web de GitHub, entra primero a su carpeta: todo lo que se arrastra a la portada del repositorio queda suelto en la raíz y el sitio no lo usa.

No borres `CNAME` (conecta el dominio) ni `.nojekyll`.

## Pruebas

```bash
node --test herramientas/webpay.test.cjs   # cotización, pago y correos, sin red (Node 22.13 o superior)
```

## Medición

Sin `analitica.ga4Id` en `config/sitio.js` no se carga nada externo ni se mide la visita. Si se activa, hay que actualizar antes la política de privacidad.
