# PayPal en Impulse Studio

El botón está en el resumen de Precios. Cobra una vez el plan y los extras seleccionados. La mantención se cotiza aparte. Los valores son «desde». Acuerda antes el alcance y el importe final con el cliente. El sistema no valida contratos ni vincula pagos a solicitudes de cotización.

## Activación

1. En https://developer.paypal.com/dashboard/applications crea o elige una aplicación de Sandbox de tu cuenta de vendedor. Usa su Client ID y Secret solo en Supabase.
2. En el proyecto dgugjibnqyubtoczsgqb de Supabase, abre Edge Functions → Secrets. Agrega estas cuatro variables por separado.

| Nombre | Valor |
| --- | --- |
| PAYPAL_MODE | sandbox |
| PAYPAL_CLIENT_ID | Client ID de la app de prueba |
| PAYPAL_CLIENT_SECRET | Secret de esa misma app |
| PAYPAL_CLP_PER_USD | Pesos por dólar acordados por el estudio, solo número positivo, con punto para decimales |

La tasa es manual. Actualízala en Secrets. El total en USD es el importe en CLP dividido por la tasa y redondeado a centavos. Nunca guardes secretos en GitHub, el ZIP o el navegador.

3. Con la CLI de Supabase instalada, abre la terminal en la carpeta donde está index.html y ejecuta

```sh
supabase login
supabase functions deploy paypal --project-ref dgugjibnqyubtoczsgqb --no-verify-jwt
```

La función es pública para visitantes sin sesión. El servidor recalcula el precio y firma cada orden. El origen predeterminado es https://impulsastudio.app. Para probar en otra raíz configura PAYPAL_SITE con el origen exacto sin barra final y restáuralo antes de publicar. El archivo de entrada es supabase/functions/paypal/index.ts.

4. Prueba en un sitio de ensayo. Verifica los tres planes, extras por unidad, cancelación y compra con una cuenta personal Sandbox distinta del vendedor. Regresa en la misma pestaña y comprueba la captura en PayPal. El botón de prueba muestra un aviso y no cobra dinero real.
5. Para producción usa el Client ID y Secret de la app Live del vendedor, establece PAYPAL_MODE en live y revisa la tasa y la recepción de USD. Publica el sitio actualizado en GitHub Pages conservando CNAME. Comprueba cada pago en la cuenta del vendedor antes de comenzar el trabajo.

Si se cierra la pestaña antes de volver, la captura puede quedar pendiente. Revisa la actividad de PayPal antes de pedir otro pago. No hay webhook ni registro adicional en la base de datos. El comprobante se muestra al volver y la transacción se consulta en PayPal.

Al modificar config/precios.js ejecuta `node herramientas/catalogo-paypal.cjs` y despliega de nuevo la función antes de actualizar la página.
