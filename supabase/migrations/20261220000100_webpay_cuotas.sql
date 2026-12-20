-- Cuotas de Webpay Plus: número de cuotas y tipo de pago que informa Transbank al confirmar.
alter table public.impulse_webpay
  add column if not exists installments integer not null default 0 check (installments >= 0),
  add column if not exists payment_type text;
