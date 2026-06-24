-- Ejecutar en: Supabase Dashboard → SQL Editor

create table if not exists consultas (
  id                uuid        default gen_random_uuid() primary key,
  nombre            text        not null,
  telefono          text,
  correo            text,
  area              text,
  contacto_preferido text,
  descripcion       text,
  fecha_envio       timestamptz default now()
);

-- Habilitar Row Level Security
alter table consultas enable row level security;

-- Permitir INSERT anónimo (el formulario web no requiere login)
create policy "insert_anonimo" on consultas
  for insert to anon with check (true);

-- Solo el rol autenticado (tú, desde el dashboard) puede leer/editar
create policy "select_autenticado" on consultas
  for select to authenticated using (true);
