# Pendientes

Actualizado el 21-12-2026 (V7). El sitio funciona mientras tanto: esto depende de los fundadores.

## Confirmar

- [ ] **Condiciones y privacidad** (`/condiciones/` y `/privacidad/`): leerlas y aprobarlas.
- [ ] **Límites de cada servicio** (`config/precios.js` → `alcance`). Son una propuesta:
  - Página: hasta 4 secciones. Banner: versión computador y celular, 1 ronda.
  - Logotipo: 1 propuesta y 1 ronda, en SVG y PNG. Animaciones: hasta 3.
  - Catálogo: 20 productos. Inventario: sin conexión con la caja del local. Pedidos: sin boletas.
  - Despacho: 1 empresa. Reservas: 1 calendario y 5 servicios. Chatbot: 15 preguntas. Correos: 3 tipos.
  - Multidioma: 1 idioma y 1 página de 5 secciones. Inicio de sesión: sin Google. Cotizador: 20 opciones.
  - SEO y auditoría: hasta 5 páginas.
- [ ] **Solucar Más:** el texto del caso y las funciones que se muestran.
- [ ] **Orión:** permiso para mostrar las fotografías de la joyería en la propuesta conceptual.

## Servidor (Supabase)

- [ ] Volver a desplegar `enviar-solicitud`: calcula el total en el servidor, evita correos repetidos y le envía al cliente su cotización. El formulario ya funciona con la versión publicada.
- [x] Actualizar los precios de `webpay` y desplegar el anticipo.
- [ ] El plan gratuito pausa el proyecto tras una semana sin uso. Entrar de vez en cuando o contratar un plan.

## Pagos

- [x] Transbank comunicó la asignación de credenciales productivas.
- [ ] Solicitar el reemplazo de la clave expuesta y confirmar su revocación.
- [ ] Publicar la función y el sitio, validar $50 reales y comprobar la orden en ambos sistemas antes de habilitar ventas. Ver `WEBPAY.md`.
- [x] Webpay cobra el 50% del plan y extras al comenzar. El saldo se coordina al aprobar el proyecto. La mantención queda fuera de este pago.

## Revisar con un profesional

- [ ] **Contador:** documento que se emite por cada venta y tratamiento del IVA. El precio publicado debe ser el total que paga el cliente.
- [ ] **Abogado:**
  - Derecho a retracto de 10 días en ventas a distancia (Ley 19.496, art. 3 bis b, y su reglamento de 2024). Se decidió no excluirlo.
  - Normas de consumo cuando el cliente es una micro o pequeña empresa (Ley 20.416).
  - Tiempo que se guardan las solicitudes y uso de proveedores fuera de Chile.
  - Ley 21.719 de datos personales, que entra en vigencia el 15-10-2027.

## Contenido

- [ ] Redes sociales (`config/sitio.js` → `redes`). Vacías se ocultan.
- [ ] Más proyectos de clientes, con su autorización.
- [ ] Testimonios reales, con autorización.
- [ ] Google Search Console: verificar el dominio y enviar `https://impulsestudio.cl/sitemap.xml`.
- [ ] `experimental/` es una prueba antigua con precios que ya no rigen. Está fuera de Google, pero se puede abrir con la dirección exacta. Se recomienda borrarla.
