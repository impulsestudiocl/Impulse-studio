# Pendientes

Actualizado el 30-12-2026 (V10). El sitio funciona mientras tanto: esto depende de los fundadores.

## Confirmar

- [ ] **Publicar la V10:** primero el sitio y enseguida las funciones `enviar-solicitud` y `webpay`. Pasos en `WEBPAY.md`.
- [ ] **Segunda mitad:** tener listos los datos de transferencia para mandarlos al cliente cuando apruebe. El sitio no los muestra.
- [ ] **Logo gratis:** contar a mano los 5 cupos. Al llenarse, `activo: false` en `config/precios.js` → `logoGratis`, ejecutar `generar.js` y `catalogo-webpay.cjs`, y desplegar `enviar-solicitud`.
- [ ] **Mantención Media:** incluye renovar dominio y hosting. Revisar que $30.000 al mes cubra ese costo.
- [ ] **Condiciones de la V10:** revisar el pago en dos mitades, los plazos de 3, 5 y 7 días y el logo gratis antes de publicar.
- [ ] **Condiciones y privacidad** (`/condiciones/` y `/privacidad/`): leerlas y aprobarlas. Privacidad suma el pago con Webpay.
- [ ] **Límites de cada servicio** (`config/precios.js` → `alcance`). Son una propuesta:
  - Página: hasta 4 secciones. Banner: versión computador y celular, 1 ronda.
  - Logotipo: 1 propuesta y 1 ronda, en SVG y PNG. Animaciones: hasta 3.
  - Catálogo: 20 productos. Inventario: sin conexión con la caja del local. Pedidos: sin boletas.
  - Despacho: 1 empresa. Reservas: 1 calendario y 5 servicios. Chatbot: 15 preguntas. Correos: 3 tipos.
  - Multidioma: 1 idioma y 1 página de 5 secciones. Inicio de sesión: sin Google. Cotizador: 20 opciones.
  - SEO y auditoría: hasta 5 páginas.
- [ ] **Solucar Más:** que el cliente esté de acuerdo con cómo se cuenta su caso en la portada. Si hay un resultado medido o un comentario suyo, se puede sumar en `config/galeria.js`.

## Servidor y pagos

- [x] Publicar la versión 8: base de datos, funciones y sitio (30-12-2026).
- [x] Webpay en producción: compra real de $50 aprobada y modo `live` desde el 30 de diciembre de 2026. Ver `WEBPAY.md`.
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
