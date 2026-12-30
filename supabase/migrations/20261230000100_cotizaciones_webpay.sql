-- Une cada pago con su cotización.
-- Aplicar antes de desplegar las funciones enviar-solicitud y webpay de esta versión.

-- La solicitud guarda el número y el detalle de la cotización que calculó el servidor.
alter table public.impulse_solicitudes
  add column if not exists folio text unique check (folio ~ '^IS-[2-9A-HJ-NP-Z]{5}$'),
  add column if not exists cotizacion jsonb;

-- El pago apunta a su cotización. Si la solicitud se borra a pedido de la persona, el registro del pago queda.
alter table public.impulse_webpay
  add column if not exists solicitud_id uuid references public.impulse_solicitudes (id) on delete set null,
  add column if not exists card_last4 text check (card_last4 ~ '^[0-9]{4}$');
create index if not exists impulse_webpay_solicitud_idx on public.impulse_webpay (solicitud_id, created_at desc);

-- Una cotización se paga una sola vez, aunque la abran en dos pestañas.
create unique index if not exists impulse_webpay_un_pago on public.impulse_webpay (solicitud_id, live) where state in ('processing', 'paid');
