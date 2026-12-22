-- One-time cleanup for legacy "SEO Keywords" blocks in Supabase content.
-- Run only after reviewing the preview queries in the Dashboard SQL Editor.
-- This script does not run automatically.

-- Preview rows that still contain a keyword block.
select id, 'services' as source, name as label
from services
where description ~* '(?:focus|seo)\s+keywords?\s*:'; 

select id, 'blogs' as source, slug as label
from blogs
where content ~* '(?:focus|seo)\s+keywords?\s*:'
   or meta_desc ~* '(?:focus|seo)\s+keywords?\s*:'
   or meta_title ~* '(?:focus|seo)\s+keywords?\s*:';

select id, 'hero_slides' as source, title as label
from hero_slides
where subtitle ~* '(?:focus|seo)\s+keywords?\s*:';

select id, 'site_products' as source, name as label
from site_products
where description ~* '(?:focus|seo)\s+keywords?\s*:';

select id, 'site_projects' as source, name as label
from site_projects
where description ~* '(?:focus|seo)\s+keywords?\s*:';

select id, 'company' as source, name as label
from company
where about ~* '(?:focus|seo)\s+keywords?\s*:'
   or vision ~* '(?:focus|seo)\s+keywords?\s*:'
   or mission ~* '(?:focus|seo)\s+keywords?\s*:';

begin;

update services
set description = nullif(btrim(regexp_replace(description, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), '')
where description ~* '(?:focus|seo)\s+keywords?\s*:';

update hero_slides
set subtitle = nullif(btrim(regexp_replace(subtitle, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), '')
where subtitle ~* '(?:focus|seo)\s+keywords?\s*:';

update site_products
set description = nullif(btrim(regexp_replace(description, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), '')
where description ~* '(?:focus|seo)\s+keywords?\s*:';

update site_projects
set description = nullif(btrim(regexp_replace(description, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), '')
where description ~* '(?:focus|seo)\s+keywords?\s*:';

update company
set
  about = nullif(btrim(regexp_replace(about, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), ''),
  vision = nullif(btrim(regexp_replace(vision, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), ''),
  mission = nullif(btrim(regexp_replace(mission, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), ''),
  updated_at = now()
where about ~* '(?:focus|seo)\s+keywords?\s*:'
   or vision ~* '(?:focus|seo)\s+keywords?\s*:'
   or mission ~* '(?:focus|seo)\s+keywords?\s*:';

update blogs
set
  content = nullif(btrim(regexp_replace(content, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), ''),
  meta_desc = nullif(btrim(regexp_replace(meta_desc, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), ''),
  meta_title = nullif(btrim(regexp_replace(meta_title, '\s*(?:focus|seo)\s+keywords?\s*:[\s\S]*$', '', 'i')), '')
where content ~* '(?:focus|seo)\s+keywords?\s*:'
   or meta_desc ~* '(?:focus|seo)\s+keywords?\s*:'
   or meta_title ~* '(?:focus|seo)\s+keywords?\s*:';

commit;
