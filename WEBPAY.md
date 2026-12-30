# Impulse Studio · Activación de Webpay Plus

Esta versión se preparó para el sitio de Impulse Studio del 23 de diciembre de 2026. Las pruebas automatizadas usan datos simulados. La publicación y la transacción real quedan pendientes.

## 1. Preparar el proyecto

- Solicita a Transbank revocar la clave que apareció en la captura y emitir otra. Nunca guardes la nueva en GitHub, en el navegador del cliente ni en mensajes.
- Trabaja en [Supabase de Impulse Studio](https://supabase.com/dashboard/project/dgugjibnqyubtoczsgqb/functions). Verifica la referencia `dgugjibnqyubtoczsgqb` antes de editar.
- En Table Editor revisa que exista `public.impulse_webpay` y que incluya `installments` y `payment_type`. Si la tabla falta, aplica las migraciones del repositorio `20261218000100_webpay.sql` y `20261220000100_webpay_cuotas.sql` en ese orden. Si solo faltan las columnas, aplica únicamente la segunda. Mantén RLS y los permisos originales. No se necesitan tablas nuevas.
- Si el repositorio cambió después de esta copia, integra los cambios revisando las diferencias. Conserva una copia de la función desplegada y del sitio anterior para poder volver atrás.

## 2. Publicar con las ventas cerradas

1. En **Edge Functions → Secrets**, deja `WEBPAY_MODE` en `off` antes de desplegar si no hay transacciones en curso. Para una tienda que ya cobra, coordina primero el cierre de órdenes abiertas.
2. En **Edge Functions → webpay → Code** reemplaza el contenido de `index.ts` con `supabase/functions/webpay/index.ts` y pulsa **Deploy**. La función recibe el retorno del banco sin un JWT de usuario. Desactiva la verificación JWT únicamente para `webpay`. La función verifica la orden con Transbank. Como alternativa, usa la CLI desde la raíz del proyecto.

```sh
supabase functions deploy webpay --project-ref dgugjibnqyubtoczsgqb --no-verify-jwt
```

3. Publica la versión actualizada del sitio en la rama de GitHub Pages. Conserva `CNAME` y `.nojekyll`. La portada debe alojarse en https://impulsestudio.cl. GitHub Pages no despliega la función de Supabase.
4. En [Secrets](https://supabase.com/dashboard/project/dgugjibnqyubtoczsgqb/functions/secrets) configura estos valores. Cambia el modo al final.

| Nombre | Valor |
|---|---|
| `WEBPAY_LIVE_CODE` | Código de comercio productivo de 12 dígitos del correo, sin comillas |
| `WEBPAY_LIVE_KEY` | Nueva clave secreta emitida por Transbank |
| `WEBPAY_VALIDATION_PASS` | Código temporal aleatorio de 32 dígitos hexadecimales, independiente de las credenciales de Transbank |
| `WEBPAY_MODE` | `validacion` |

En Windows puedes generar el código temporal en PowerShell con `[guid]::NewGuid().ToString('N')`. Cópialo en el secreto temporal y consérvalo solo hasta completar la prueba. Las credenciales internas de Supabase permanecen en el servidor.

## 3. Hacer una única compra de $50 CLP

1. Abre https://impulsestudio.cl/?webpay=validar una vez publicado el cambio. El enlace por sí solo no crea órdenes. Si no ves el diálogo de prueba interna, detente y revisa la publicación y los secretos.
2. Introduce únicamente el código temporal del equipo. Pulsa **Pagar $50 con Webpay**. En el sitio oficial de Transbank, revisa el comercio y el monto antes de pagar con tarjeta real. Los $50 son un cargo real independiente de los planes.
3. Espera el comprobante **Prueba de $50 · Pago confirmado**. Contrasta la orden y la autorización con el Portal de Clientes y la tabla de Supabase. Puedes consultar los últimos intentos con esta lectura en SQL Editor.

```sql
select buy_order, amount, state, "authorization", paid_at
from public.impulse_webpay
where live is true and cart->>'kind' = 'validation'
order by created_at desc limit 5;
```

4. Cada código admite una sola orden. Si se canceló o fue rechazada, comprueba primero que no hubo cargo. Para iniciar otro intento genera un código nuevo y actualiza `WEBPAY_VALIDATION_PASS`. Si la orden está pendiente o en proceso, o hubo un cargo sin confirmación, evita pagar otra vez. Verifica la operación con Transbank indicando el número de orden, sin enviar claves ni datos de tarjeta.

## 4. Habilitar los anticipos

Solo después de confirmar el pago de $50 en ambos sistemas, elimina `WEBPAY_VALIDATION_PASS` y cambia `WEBPAY_MODE` a `live`. Recarga la portada sin parámetros y selecciona un plan. Verifica el resumen antes de continuar. No hace falta pagar un plan real para revisar el cálculo.

| Plan sin extras | Total CLP | Anticipo | Saldo |
|---|---:|---:|---:|
| Landing | $99.990 | $49.995 | $49.995 |
| Negocio | $179.990 | $89.995 | $89.995 |
| Prime | $299.990 | $149.995 | $149.995 |

El servidor incluye los extras de precio fijo y excluye la mantención mensual. Las cotizaciones con precios «desde» y los trabajos sobre una web existente se coordinan por separado. Conserva la fila de validación aprobada. La función la consulta para habilitar ventas del mismo comercio. La orden y su número de autorización permiten conciliar el pago. El sistema no vincula automáticamente la orden a una solicitud de cotización.

## Operación y pruebas

- `pausa` bloquea nuevas órdenes y permite recibir retornos productivos ya iniciados. Úsalo si surge una incidencia. El sitio conserva el cotizador.
- `off` deshabilita la función, incluidos los retornos. Evita usarlo con órdenes pendientes.
- `test` utiliza exclusivamente el simulador en `?webpay=test`. Un pago simulado nunca habilita las ventas.
- `node --test herramientas/webpay.test.cjs` ejecuta las pruebas sin red con Node 20 o superior. Para actualizar precios vuelve a generar el catálogo y despliega las funciones según el README.

[Documentación de Webpay Plus](https://transbankdevelopers.com/documentacion/webpay-plus) · [Secretos en Supabase](https://supabase.com/docs/guides/functions/secrets) · [Configuración de funciones](https://supabase.com/docs/guides/functions/function-configuration)
