# Pago en línea con Webpay Plus

## Cómo funciona

1. La persona arma su cotización en la portada y la envía. El servidor la calcula con su propia lista de precios, le pone un número (`IS-XXXXX`) y se la manda por correo con un enlace.
2. El enlace abre `https://impulsestudio.cl/cotizacion/#…`, con el detalle, el total y las dos mitades. No muestra datos personales.
3. Si los pagos están abiertos, ahí mismo está el botón para pagar la primera mitad en la página de Transbank. También se puede pagar desde la portada: «Pagar con Webpay» envía la solicitud y abre Transbank de inmediato, con esa misma cotización.
4. Al volver, la misma página muestra el comprobante, con lo pagado y lo que queda por pagar. El equipo y el cliente lo reciben también por correo.
5. La segunda mitad se paga por transferencia, cuando el cliente aprueba el resultado. El sitio no la cobra ni la registra: el equipo manda los datos bancarios y revisa la transferencia.

Cada pago queda unido a su cotización y una cotización tiene un solo pago en línea. No se pagan en línea las cotizaciones con precios «desde» ni los trabajos sobre una web que ya existe: esos montos se confirman antes. La mantención mensual va aparte.

| Plan sin extras | Total | Para comenzar (Webpay) | Al aprobar (transferencia) |
|---|---:|---:|---:|
| Landing | $99.990 | $49.995 | $49.995 |
| Negocio | $179.990 | $89.995 | $89.995 |
| Prime | $299.990 | $149.995 | $149.995 |

Si el total es impar, el peso que sobra queda en la segunda mitad. Las cotizaciones pagadas enteras antes de este cambio siguen mostrando su pago completo, sin saldo.

## Publicar esta versión

Los pagos están abiertos: el orden importa. Proyecto de Supabase: `dgugjibnqyubtoczsgqb`. La base de datos no cambia.

1. **Sitio.** Publica la rama en `main` y espera a que se vea en línea. Mientras falten las funciones, el sitio nuevo no ofrece pagar: así nadie ve «la mitad» y paga el total.
2. **Funciones, enseguida.** Despliega `enviar-solicitud` y `webpay` con el código de `supabase/functions/`, las dos con *Verify JWT* desactivado: las llaman visitantes sin cuenta, y Transbank al volver.

   ```sh
   supabase functions deploy enviar-solicitud --project-ref dgugjibnqyubtoczsgqb --no-verify-jwt
   supabase functions deploy webpay --project-ref dgugjibnqyubtoczsgqb --no-verify-jwt
   ```

3. Envía una cotización de prueba desde la portada, abre el enlace del correo y revisa que el botón muestre la mitad. No hace falta pagar.

Para volver atrás, publica la versión anterior del sitio y despliega las dos funciones de esa misma versión.

## Modos

Se cambian en Supabase → *Edge Functions* → *Secrets* → `WEBPAY_MODE`. No hay que tocar el sitio.

| Modo | Qué hace |
|---|---|
| `off` | Sin pagos. Las cotizaciones se siguen viendo. |
| `test` | Solo el simulador de Transbank, y solo para quien usa el enlace de prueba. |
| `validacion` | Solo la compra real de $50 del equipo. |
| `live` | Pagos abiertos al público, si ya hay una compra de $50 aprobada con el mismo código de comercio. |
| `pausa` | No crea pagos nuevos, pero recibe a quien ya estaba pagando. Es el que se usa si algo falla. |

## Probar con el simulador

1. Deja `WEBPAY_MODE` en `test`.
2. Pide una cotización en la portada y abre su enlace.
3. Agrega `?webpay=test` antes del signo `#`: `https://impulsestudio.cl/cotizacion/?webpay=test#…`
4. Paga con las [tarjetas de prueba de Transbank](https://www.transbankdevelopers.cl/documentacion/como_empezar#tarjetas-de-prueba). No se cobra nada y la página lo dice.

## Pasar a producción

1. Carga estos valores en *Secrets*. Escríbelos directo en Supabase: nunca en GitHub, en un chat ni en un correo.

   | Nombre | Valor |
   |---|---|
   | `WEBPAY_LIVE_CODE` | Código de comercio de producción, 12 dígitos |
   | `WEBPAY_LIVE_KEY` | Llave secreta de producción |
   | `WEBPAY_VALIDATION_PASS` | Código temporal de 32 caracteres. En PowerShell: `[guid]::NewGuid().ToString('N')` |
   | `WEBPAY_MODE` | `validacion` |

2. Abre `https://impulsestudio.cl/cotizacion/?webpay=validar`, escribe el código temporal y paga los $50 con una tarjeta real. Es un cobro de verdad.
3. Comprueba que aparezca «Pago confirmado» y que la misma orden esté en el portal de Transbank.
4. Cambia `WEBPAY_MODE` a `live` y borra `WEBPAY_VALIDATION_PASS`.
5. Abre una cotización sin `?webpay=test` y revisa que el botón muestre la mitad correcta.

Cada código temporal sirve para una sola orden. Si la compra se cancela o la rechazan, genera otro. Si queda en proceso, no pagues de nuevo: busca la orden en el portal de Transbank.

Las cuotas se anuncian solo si se activan en `config/precios.js` → `pago.webpay.cuotas`. Hazlo cuando Transbank confirme cuáles tiene tu contrato.

## Revisar los pagos

En *SQL Editor*:

```sql
select p.paid_at, s.folio, p.amount, p.state, p.buy_order, p."authorization", p.live
from public.impulse_webpay p
left join public.impulse_solicitudes s on s.id = p.solicitud_id
order by p.created_at desc limit 20;
```

- `paid`: pagado. `processing`: esperando a Transbank; se resuelve solo cuando alguien abre la cotización.
- `failed` y `cancelled`: no hubo cobro. El cliente puede intentarlo de nuevo.
- `pending`: la persona fue a Webpay y no volvió. No hubo cobro.
- Una devolución se hace en el portal de Transbank. El sitio no devuelve dinero.

## Pruebas automáticas

`node --test herramientas/webpay.test.cjs` recorre la cotización, el pago y los correos con Supabase y Transbank simulados, sin red. Necesita Node 22.13 o superior.

[Documentación de Webpay Plus](https://www.transbankdevelopers.cl/documentacion/webpay-plus) · [Secrets en Supabase](https://supabase.com/docs/guides/functions/secrets)
