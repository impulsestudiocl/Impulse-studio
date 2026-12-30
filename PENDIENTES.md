# Pendientes

Actualizado el 30-12-2026 (V8). El sitio funciona mientras tanto: esto depende de los fundadores.

## Confirmar

- [ ] **Condiciones y privacidad** (`/condiciones/` y `/privacidad/`): leerlas y aprobarlas. Privacidad suma el pago con Webpay, el WhatsApp opcional y el reproductor de TikTok.
- [ ] **Límites de cada servicio** (`config/precios.js` → `alcance`). Son una propuesta:
  - Página: hasta 4 secciones. Banner: versión computador y celular, 1 ronda.
  - Logotipo: 1 propuesta y 1 ronda, en SVG y PNG. Animaciones: hasta 3.
  - Catálogo: 20 productos. Inventario: sin conexión con la caja del local. Pedidos: sin boletas.
  - Despacho: 1 empresa. Reservas: 1 calendario y 5 servicios. Chatbot: 15 preguntas. Correos: 3 tipos.
  - Multidioma: 1 idioma y 1 página de 5 secciones. Inicio de sesión: sin Google. Cotizador: 20 opciones.
  - SEO y auditoría: hasta 5 páginas.
- [ ] **Solucar Más:** que el cliente esté de acuerdo con su página (`/proyectos/solucar-mas/`). Si hay un resultado medido o un comentario suyo, se puede sumar en `config/proyectos.js`.

## Servidor y pagos

- [ ] Publicar la versión 8 en este orden: base de datos, funciones, sitio. Ver `WEBPAY.md`.
- [ ] Pasar Webpay a producción: credenciales vigentes, compra real de $50 y modo `live`. Ver `WEBPAY.md`.
- [ ] Preguntar a Transbank qué cuotas tiene el contrato, y anunciarlas solo entonces.
- [ ] El plan gratuito de Supabase pausa el proyecto tras una semana sin uso. Entrar de vez en cuando o contratar un plan antes de abrir los pagos.

## Revisar con un profesional

- [ ] **Contador:** documento que se emite por cada venta y tratamiento del IVA. El precio publicado debe ser el total que paga el cliente.
- [ ] **Abogado:**
  - Derecho a retracto de 10 días en ventas a distancia (Ley 19.496, art. 3 bis b, y su reglamento de 2024). Se decidió no excluirlo.
  - Normas de consumo cuando el cliente es una micro o pequeña empresa (Ley 20.416).
  - Tiempo que se guardan las solicitudes y uso de proveedores fuera de Chile.
  - Ley 21.719 de datos personales, que entra en vigencia el 15-10-2027.

## Contenido

- [ ] Más proyectos de clientes, con su autorización.
- [ ] Testimonios reales, con autorización.
- [ ] Google Search Console: verificar el dominio y enviar `https://impulsestudio.cl/sitemap.xml`.
