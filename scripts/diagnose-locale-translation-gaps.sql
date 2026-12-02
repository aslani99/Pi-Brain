-- READ ONLY. Run in Supabase SQL Editor to inspect quiz translation coverage across all 12 locales.
with supported_locales(locale) as (
  values
    ('en'), ('fa'), ('ar'), ('de'), ('es'), ('fr'),
    ('ru'), ('tr'), ('hi'), ('zh'), ('ja'), ('pt')
),
approved_english as (
  select distinct slug, category, difficulty
  from public.questions
  where locale = 'en'
    and review_status = 'approved'
)
select
  l.locale,
  count(q.id) filter (where q.review_status = 'approved') as approved_questions,
  count(q.id) filter (where q.review_status = 'draft') as draft_questions,
  (select count(*) from approved_english) as approved_en_baseline,
  greatest(
    0,
    (select count(*) from approved_english) -
    count(distinct q.slug) filter (
      where q.slug in (select slug from approved_english)
        and q.review_status <> 'rejected'
    )
  ) as missing_from_en_baseline
from supported_locales l
left join public.questions q on q.locale = l.locale
group by l.locale
order by approved_questions desc, l.locale;
