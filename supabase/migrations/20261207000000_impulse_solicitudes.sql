-- Aplicada en el proyecto Supabase dgugjibnqyubtoczsgqb el 2026-12-07 (migración «impulse_solicitudes»).
-- Se guarda aquí como registro. No volver a ejecutar sobre el mismo proyecto.
create table if not exists public.impulse_solicitudes (
  id uuid primary key default gen_random_uuid(),
  creado_en timestamptz not null default now(),
  tipo text not null check (tipo in ('rapida','detallada')),
  nombre text not null check (char_length(nombre) between 1 and 120),
  correo text not null check (char_length(correo) between 5 and 254),
  telefono text check (telefono is null or char_length(telefono) <= 40),
  marca text check (marca is null or char_length(marca) <= 120),
  servicio text check (servicio is null or char_length(servicio) <= 300),
  presupuesto text check (presupuesto is null or char_length(presupuesto) <= 120),
  resumen text not null check (char_length(resumen) between 1 and 6000),
  idioma text not null default 'es' check (idioma in ('es','en')),
  pagina text check (pagina is null or char_length(pagina) <= 300),
  ip_hash text,
  correo_equipo text not null default 'pendiente' check (correo_equipo in ('pendiente','enviado','error')),
  correo_cliente text not null default 'pendiente' check (correo_cliente in ('pendiente','enviado','error')),
  error_detalle text
);
comment on table public.impulse_solicitudes is 'Impulse Studio: solicitudes del sitio. Escritura solo vía Edge Function enviar-solicitud.';
create index if not exists impulse_solicitudes_ip_idx on public.impulse_solicitudes (ip_hash, creado_en desc);
create index if not exists impulse_solicitudes_correo_idx on public.impulse_solicitudes (lower(correo), creado_en desc);
create index if not exists impulse_solicitudes_creado_idx on public.impulse_solicitudes (creado_en desc);
alter table public.impulse_solicitudes enable row level security;
-- Sin políticas: anon y authenticated no pueden leer ni escribir. La clave de servicio omite RLS.
revoke all on public.impulse_solicitudes from anon, authenticated;
