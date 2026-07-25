-- ─────────────────────────────────────────────────────────────
-- Esquema de base de datos para Delivery Control (Supabase)
-- Ejecútalo en:  Supabase → SQL Editor → New query → Run
-- ─────────────────────────────────────────────────────────────

-- Extensión para generar UUIDs
create extension if not exists "pgcrypto";

-- ---------- Motorizados ----------
create table if not exists public.motorizados (
  id         uuid primary key default gen_random_uuid(),
  nombre     text not null,
  telefono   text default '',
  estado     text not null default 'Activo',  -- Activo | Inactivo
  created_at timestamptz not null default now()
);

-- ---------- Carreras ----------
create table if not exists public.carreras (
  id            uuid primary key default gen_random_uuid(),
  motorizado_id uuid references public.motorizados(id) on delete set null,
  fecha         date not null,
  hora          text not null,          -- "HH:MM"
  producto      text default '',
  origen        text default '',
  destino       text default '',
  precio        numeric(12,2) not null default 0,
  metodo_pago   text not null,          -- efectivo_usd | efectivo_bs | usdt | pago_movil
  concretado    boolean not null default true,
  estado        text not null default 'Pendiente', -- Pendiente | En ruta | Entregado | Cancelado
  created_at    timestamptz not null default now()
);

create index if not exists carreras_motorizado_idx on public.carreras (motorizado_id);
create index if not exists carreras_fecha_idx on public.carreras (fecha);

-- ---------- Seguridad (RLS) ----------
-- Se habilita RLS y se permite acceso con la clave anónima (app interna
-- protegida por su propio login). Si luego usas Supabase Auth, reemplaza
-- las políticas 'anon' por 'authenticated'.
alter table public.motorizados enable row level security;
alter table public.carreras   enable row level security;

drop policy if exists "acceso_motorizados" on public.motorizados;
create policy "acceso_motorizados" on public.motorizados
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "acceso_carreras" on public.carreras;
create policy "acceso_carreras" on public.carreras
  for all to anon, authenticated using (true) with check (true);
