# Correos automáticos con Supabase

Cuando alguien usa **«Enviar solicitud»** (cotización rápida o detallada), el sitio llama a la Edge Function `enviar-solicitud`. La función:

1. Revisa que la llamada venga del sitio (origen permitido), que los datos sean válidos y que la persona haya marcado la autorización.
2. Aplica límites anti-abuso: 5 solicitudes por hora por conexión, 3 por hora por correo y 150 por día en total. Un campo oculto detiene a los robots simples.
3. Guarda la solicitud en la tabla `public.impulse_solicitudes` (protegida: nadie puede leerla desde el navegador).
4. Envía **dos correos reales**: un aviso al equipo (al responderlo, le escribes directo al cliente) y una confirmación al cliente con copia de lo que envió (al responderla, te escribe a ti).
5. Anota en la tabla si cada correo salió (`enviado` / `error`).

Si el aviso al equipo falla, el sitio muestra un error y ofrece WhatsApp o correo. Nunca muestra «enviado» si no salió.

## Proyecto Supabase

- Proyecto: `impulsestudiocl's Project` (ref `dgugjibnqyubtoczsgqb`, región us-west-2, plan gratuito).
- Función: `https://dgugjibnqyubtoczsgqb.supabase.co/functions/v1/enviar-solicitud`
- Código: `supabase/functions/enviar-solicitud/index.ts`. Tabla: `supabase/migrations/`.
- Ninguna clave está en el repositorio. Las claves se guardan como **secrets** de la función.

> El plan gratuito de Supabase pausa el proyecto tras 1 semana sin actividad. Si se pausa, el sitio muestra el error y ofrece WhatsApp; se reactiva desde el panel.

## Configurar el correo (una vez)

### Opción recomendada: Gmail (gratis, sin dominio)

Envía desde `impulse.studio.cl@gmail.com`, así que los correos llegan con tu dirección real.

1. Activa la **verificación en 2 pasos** en la cuenta de Google de `impulse.studio.cl@gmail.com`.
2. Entra a <https://myaccount.google.com/apppasswords>, crea una contraseña de aplicación llamada «Impulse web» y copia las 16 letras. **No es tu contraseña normal** y puedes revocarla cuando quieras.
3. En Supabase → *Edge Functions* → *Secrets*, agrega:
   - `CORREO_PROVEEDOR` = `gmail`
   - `GMAIL_CLAVE_APP` = las 16 letras
4. Prueba el formulario. La fila nueva en `impulse_solicitudes` debe decir `enviado` en ambas columnas.

Límite: Gmail personal permite alrededor de 500 destinatarios al día; la función se corta antes (150 solicitudes ≈ 300 correos).

### Alternativa: Resend (cuando tengan dominio propio)

- Plan gratuito: 3.000 correos al mes y 100 al día. Sin dominio verificado solo puede enviar a tu propio correo, así que **la confirmación al cliente fallaría**. Con un dominio verificado (ej. `impulsestudio.cl`) funciona completo.
- Secrets: `CORREO_PROVEEDOR` = `resend`, `RESEND_API_KEY`, `RESEND_REMITENTE` = `Impulse Studio <hola@tudominio.cl>`.

### Otros secrets opcionales

- `CORREO_EQUIPO`: a quién llega el aviso (por defecto `contacto@impulsestudio.cl`). La cuenta que envía sigue siendo `impulse.studio.cl@gmail.com`.
- `GMAIL_USUARIO`: cuenta que envía (por defecto la misma).
- `ORIGENES_PERMITIDOS`: dominios que pueden usar la función, separados por coma. Por defecto `https://impulsestudiocl.github.io,http://localhost:8080,http://127.0.0.1:8080`. **Si contratan un dominio propio, agréguenlo aquí** o el formulario dará error.

## Desactivar

En `config/sitio.js` → `envioDirecto.activo: false`. El sitio vuelve a funcionar solo con WhatsApp y correo.

## Ver las solicitudes

Supabase → *Table Editor* → `impulse_solicitudes`. Ahí están todas, aunque algún correo haya fallado (ver `error_detalle`).
