create table if not exists blog_subscribers (
  id bigserial primary key,
  email text not null unique,
  source text not null default 'blog',
  created_at timestamptz not null default now()
);

create table if not exists page_views (
  id bigserial primary key,
  path text not null,
  referrer text,
  created_at timestamptz not null default now()
);

create index if not exists page_views_path_created_at_idx
  on page_views (path, created_at desc);
