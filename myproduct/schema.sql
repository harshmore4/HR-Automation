-- Run this in Supabase SQL editor. Free tier is enough for MVP.

create table jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  must_have_skills text[],
  created_at timestamptz default now()
);

create table candidates (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references jobs(id),
  name text not null,
  email text not null,
  resume_text text,
  status text default 'applied', -- applied | screened | assessed | shortlisted | rejected | hired
  created_at timestamptz default now()
);

create table resume_scores (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid references candidates(id),
  skills_match_score int,       -- 0-100
  experience_fit_score int,     -- 0-100
  reasoning text,                -- Claude's explanation, plain language
  red_flags text[],
  created_at timestamptz default now()
);

create table assessment_responses (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid references candidates(id),
  item_id text not null,        -- e.g. "B5_E1"
  response_value int not null,  -- 1-5 Likert
  created_at timestamptz default now()
);

create table trait_scores (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid references candidates(id),
  trait text not null,          -- extraversion | agreeableness | conscientiousness | emotional_stability | openness | ei_composite
  score numeric not null,       -- 1.0 - 5.0 average
  percentile int,               -- optional, needs a norm sample later
  created_at timestamptz default now()
);

create table candidate_summaries (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid references candidates(id),
  summary text not null,        -- Claude-generated plain-language synthesis
  recommend_for text,           -- e.g. "team-based roles, client-facing"
  created_at timestamptz default now()
);
