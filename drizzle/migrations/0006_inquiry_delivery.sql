alter table public.inquiries
  alter column email drop not null,
  add column nawins_inquiry_id varchar(64) unique,
  add column submission jsonb,
  add column delivery jsonb;
