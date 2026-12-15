# Versión experimental «Vitrina»

Página independiente en `/experimental/`. No toca el sitio actual: usa sus mismas imágenes, videos y `config/sitio.js` + `config/navidad.js`.

## Fase 1. Auditoría del sitio actual (15 dic 2026)

**Lo que funciona**
- Hay trabajo real para mostrar: joyería, pastelería, automotriz y el antes/después de la joyería.
- Precios claros en diciembre y varias vías de contacto (WhatsApp, correo, formulario con envío real).

**Lo que frena**
- **Portada genérica.** «Ideas que se hacen notar» con letra condensada en mayúsculas y contorno podría ser de cualquier agencia. El showreel se ve chico (un teléfono dentro de un rectángulo negro) y no muestra lo que vendes: páginas web.
- **Tipografía sin voz.** Anton + Inter es la pareja por defecto de muchas plantillas. Todo en mayúsculas grita lo mismo en cada sección.
- **Repetición de estructura.** Ofertas, proyectos, planes y servicios usan la misma tarjeta con borde y botón subrayado. El ojo no distingue qué es una oferta y qué es un proyecto.
- **Navidad pesada.** Seis tarjetas iguales más un microbloque; en móvil son casi 3 pantallas de cajas.
- **Animaciones que esconden contenido.** Servicios, proceso y cotizar dependen de una animación al hacer scroll; si falla (o en capturas y algunos navegadores) quedan bloques vacíos enormes.
- **Conversión dispersa.** Hay 5 maneras de contactar pero ninguna se adelanta: el visitante tiene que llegar al final y llenar un formulario. En móvil no hay un botón de WhatsApp siempre a mano.
- **Móvil.** La barra fija tapa la primera línea de texto; la página mide unos 16.000 px de alto.

## Fase 2. Dirección artística

**Idea:** el estudio convierte locales de barrio en vitrinas digitales. El lenguaje sale del comercio chileno: la vitrina, la pizarra de precios, el letrero. Nada de brillos, íconos ni numeraciones.

**Color** (los de la marca, con roles nuevos)
- Tinta `#121410`: portada, planes, pie.
- Crema `#f3f1ea`: fondo de lectura.
- Cartón `#dcd7c8`: fondo de comparadores.
- Verde pizarra `#0d6614`: un campo completo, la pizarra de diciembre (no un acento chico).
- Verde Impulse `#12801a`: estados activos y el plan destacado.
- Lima `#b7f34a`: solo para acciones (WhatsApp, tirador del comparador, foco) y el cierre.

**Tipografía**
- **Anybody** (variable, ancho 50 % a 150 %): titulares. Condensada se parece al logo; el eje de ancho se anima, la letra «se estira» como un impulso. Es lo memorable de la página y se usa en un solo gesto por sección.
- **Schibsted Grotesk**: textos y botones. Firme, legible y menos vista que Inter.
- Todo en minúsculas y mayúscula inicial. Sin etiquetas en mayúsculas sobre los títulos.

**Principios**
1. El trabajo real es la imagen principal; nada de maquetas inventadas.
2. Una sola idea fuerte por sección y cada sección con su forma propia (pizarra, índice, comparador, fichas, tabla, armador).
3. Cada botón dice lo que pasa: «Cotizar por WhatsApp», «Quiero esta base», «Verla en vivo».
4. El contenido se ve sin JavaScript ni animaciones; el movimiento solo responde o anuncia.

## Fase 3. Qué cambió en la versión experimental

| Pedido | Solución |
|---|---|
| Portada cinematográfica | Pantalla completa con las páginas reales de fondo. «Una web para tu joyería / pastelería / perfumería / tienda de repuestos»: el rubro cambia, la palabra se estira y la página detrás cambia con un zoom lento. Índice de rubros con barra de tiempo y botón Pausar. Showreel en ventana con sonido. |
| Tipografías | Anybody + Schibsted Grotesk, escala 1,333. |
| Composición | Cada bloque con forma propia en vez de tarjetas repetidas. |
| Animaciones y microinteracciones | Entrada del titular, eje de ancho en rubros, imagen que sigue al cursor en Proyectos, tirador del comparador, zoom en las fichas. Todo se apaga con «reducir movimiento». |
| Proyectos | Índice grande por rubro (sin nombres de negocio). Al pasar el cursor aparece la página; al hacer clic se abre en vivo dentro del sitio. |
| Antes y después | Pestañas: Página web (joyería real, con lo que cambió), Perfil de Instagram y Edición de video (marcados como ejercicio conceptual, videos sincronizados). Accesible con teclado. |
| Navidad | Pizarra verde de precios con línea de puntos, combo resaltado y cuenta de días reales hasta el 31/12 (hora de Chile). Se oculta sola fuera de la campaña. |
| Catálogo de plantillas | Fichas de estilo con un detalle de la página, filtro por rubro y la paleta medida de cada página. «Quiero esta base» abre WhatsApp con el nombre de la plantilla. |
| Móvil | Portada con la página arriba y texto abajo, botones a lo ancho, botón fijo «Cotizar por WhatsApp» que aparece al dejar la portada y se esconde en Cotizar. Unos 11.000 px de alto (antes 16.000). |
| Conversión | Cada precio, plan y plantilla abre WhatsApp con el mensaje ya escrito. Cierre «Cuéntanos qué vendes»: 3 toques arman el mensaje y se ve antes de enviarlo. |

**Reglas respetadas:** sin clientes, cifras, testimonios ni precios nuevos (todos los precios son los del sitio); proyectos solo por rubro; lo conceptual está marcado; sin íconos brillantes, «01 / X» ni brillos verdes.

**Pendiente de decidir:** si te gusta, se puede llevar esta dirección al sitio principal por partes. Los precios viven hoy en dos lugares (sitio y esta página); al fusionar conviene dejarlos en un solo archivo de configuración.
