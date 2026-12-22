-- One-time cleanup for thin location pages and pasted admin labels.
-- Review the preview query, then run the transaction in Supabase Dashboard -> SQL Editor.
-- The application also hides these rows at render time, so this migration is optional but recommended.

select slug, published, char_length(coalesce(content, '')) as content_chars,
       left(regexp_replace(coalesce(content, ''), '\s+', ' ', 'g'), 180) as content_preview
from blogs
where slug in (
  'waterproofing-service-contractor-company-in-sasaram-rohtas-bihar',
  'waterproofing-service-contractor-company-in-bodh-gaya-bihar',
  'waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar',
  'waterproofing-service-contractor-company-in-purnia-bihar',
  'waterproofing-service-contractor-company-in-darbhanga-bihar',
  'waterproofing-service-contractor-company-in-lucknow-uttar-pradesh',
  'waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals',
  'waterproofing-services-in-gaya-bihar'
)
order by created_at;

begin;

-- 1. Replace the seven label-only location pages with real service copy.
update blogs
set
  title = 'Waterproofing Contractor in Sasaram, Rohtas, Bihar',
  meta_title = 'Waterproofing Contractor in Sasaram, Rohtas | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Sasaram, Rohtas for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals handles waterproofing enquiries in Sasaram, Rohtas district and nearby areas. Share your location and leak details so the team can confirm service availability before booking.

Common Waterproofing Problems in Sasaram
Sasaram has a mix of older masonry houses, newer concrete homes, shops and public buildings. Water usually enters at terrace joints, parapet walls, bathroom corners, underground tanks and basement walls. Heavy rain followed by long dry spells can open cracks. Painting over a damp patch often fails because the leak may start at another point.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drainage outlets, parapet joints and visible cracks. The team selects a repair method for the site. Work may include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. The aim is to stop water entry and improve drainage.

Bathroom and Toilet Waterproofing
Bathroom leakage can damage ceilings below, paint, cupboards and electrical points. OSL checks pipe joints, floor slopes, wall corners and the waterproof layer near the shower or toilet. Repair can include grouting, sealing, re-laying the affected area and applying a suitable coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source and may use injection grouting, crystalline waterproofing or a protective coating. Do not cover a damp wall with paint before the leak source is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and expansion joint leaks are common in buildings that face open ground or water tanks. OSL seals movement joints with flexible material and treats damp walls after checking the source.

How the Work Is Planned
1. Share the site location, photos and the leak problem.
2. Confirm service availability for Sasaram and nearby areas.
3. Inspect the site and identify the water source.
4. Prepare a clear scope of work and material plan.
5. Complete the repair and test the treated area.

Frequently Asked Questions
Do you serve Sasaram and Rohtas district?
OSL accepts enquiries from Sasaram, Rohtas and nearby areas. Share your location to confirm availability.
Can you repair a roof leak without full rework?
Sometimes. It depends on the crack, joint and surface condition. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Sasaram project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-sasaram-rohtas-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Bodh Gaya, Bihar',
  meta_title = 'Waterproofing Contractor in Bodh Gaya, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Bodh Gaya, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals accepts waterproofing enquiries in Bodh Gaya, Gaya district and nearby areas. Send the site location and photos so the team can confirm availability and plan a site check.

Waterproofing Needs in Bodh Gaya
Bodh Gaya has homes, guest houses, hotels, shops and public buildings. Many properties face strong sun, monsoon rain and high use of water in bathrooms and kitchens. Leaks often appear at terrace joints, parapet walls, bathroom floors, water tanks and basement walls. A stain on the ceiling does not always show the true source.

Terrace and Roof Leak Repair
OSL inspects the terrace surface, slope, drain outlets, parapet joints and cracks. The team then selects a suitable repair. Options include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. Good drainage is part of the repair because standing water shortens the life of most systems.

Bathroom, Toilet and Kitchen Seepage
Bathroom and kitchen leakage can spread to ceilings, walls and nearby rooms. OSL checks pipe joints, floor slopes, wall corners and the condition of the existing waterproof layer. The repair may include grouting, sealing, partial re-laying and a new coating.

Basement, Foundation and Water Tank Work
Basement dampness can come from groundwater, poor external drainage or cracks in retaining walls. OSL checks the source before choosing injection grouting, crystalline waterproofing or a protective coating. Water tank leakage needs a safe surface and a food-safe approach where drinking water is stored.

Wall Seepage and Expansion Joints
Side wall dampness and movement joint leaks are common in large buildings. OSL seals movement joints with flexible material and treats damp walls after finding the source. Do not apply paint or putty before the leak is fixed.

How the Work Is Planned
1. Share the location, photos and the affected area.
2. Confirm service availability for Bodh Gaya and nearby areas.
3. Inspect the site and trace the water source.
4. Agree on the repair method, scope and material plan.
5. Complete the work and check the treated area.

Frequently Asked Questions
Do you serve Bodh Gaya and Gaya district?
OSL accepts enquiries from Bodh Gaya, Gaya district and nearby areas. Share your location to confirm availability.
Can a ceiling stain be repaired without opening the floor above?
Sometimes. It depends on the leak source. An inspection is needed before choosing the repair.
What details help before a site visit?
Send your location, photos of the leak and the affected room or terrace. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Bodh Gaya project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-bodh-gaya-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Biharsharif, Nalanda, Bihar',
  meta_title = 'Waterproofing Contractor in Biharsharif, Nalanda | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Biharsharif, Nalanda for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals handles waterproofing enquiries in Biharsharif, Nalanda district and nearby areas. Share your location and leak details to confirm service availability before booking.

Common Leak Points in Biharsharif
Biharsharif has older houses, new residential buildings, shops, schools and offices. Water often enters through terrace joints, parapet walls, bathroom floors, water tanks and basement walls. Seasonal rain and high summer heat can widen existing cracks. A repair that only covers the stain may fail within months.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drain outlets, parapet joints and cracks. The team then selects a repair method for the site. Work may include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. The goal is to stop water entry and remove standing water.

Bathroom and Toilet Waterproofing
Bathroom leakage can damage ceilings below, paint, cupboards and electrical points. OSL checks pipe joints, floor slopes, wall corners and the existing waterproof layer. Repair can include grouting, sealing, partial re-laying and a suitable coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source and may use injection grouting, crystalline waterproofing or a protective coating. Do not cover a damp wall with paint before the leak source is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and expansion joint leaks are common in buildings with open ground or water tanks nearby. OSL seals movement joints with flexible material and treats damp walls after checking the source.

How the Work Is Planned
1. Share the site location, photos and the leak problem.
2. Confirm service availability for Biharsharif and nearby areas.
3. Inspect the site and identify the water source.
4. Prepare a clear scope of work and material plan.
5. Complete the repair and test the treated area.

Frequently Asked Questions
Do you serve Biharsharif and Nalanda district?
OSL accepts enquiries from Biharsharif, Nalanda and nearby areas. Share your location to confirm availability.
Can you repair a terrace leak without removing the full surface?
Sometimes. It depends on the surface condition and the source of the leak. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Biharsharif project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Purnia, Bihar',
  meta_title = 'Waterproofing Contractor in Purnia, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Purnia, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals accepts waterproofing enquiries in Purnia and nearby areas. Share your location and photos so the team can confirm service availability and plan a site check.

Waterproofing Needs in Purnia
Purnia sees strong summer heat and heavy monsoon rain. Homes, shops, schools and offices often face leaks at terrace joints, parapet walls, bathroom floors, water tanks and basement walls. Older masonry and repeated patch repairs can hide the real source of water entry.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drain outlets, parapet joints and cracks. The team selects a repair method for the site. Options include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. Good drainage is part of the work because standing water can damage the new layer.

Bathroom and Toilet Waterproofing
Bathroom leakage can spread to ceilings, walls and nearby rooms. OSL checks pipe joints, floor slopes, wall corners and the condition of the existing waterproof layer. Repair may include grouting, sealing, partial re-laying and a new coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source before choosing injection grouting, crystalline waterproofing or a protective coating. Do not apply paint or putty over a damp wall before the leak is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and movement joint leaks are common in large buildings. OSL seals expansion joints with flexible material and treats damp walls after finding the source.

How the Work Is Planned
1. Share the location, photos and the affected area.
2. Confirm service availability for Purnia and nearby areas.
3. Inspect the site and trace the water source.
4. Agree on the repair method, scope and material plan.
5. Complete the work and check the treated area.

Frequently Asked Questions
Do you serve Purnia and nearby areas?
OSL accepts enquiries from Purnia and nearby areas. Share your location to confirm availability.
Can a roof leak be repaired in one visit?
Some small repairs can be done in one visit. Larger or hidden leaks may need more than one visit. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Purnia project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-purnia-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Darbhanga, Bihar',
  meta_title = 'Waterproofing Contractor in Darbhanga, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Darbhanga, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals handles waterproofing enquiries in Darbhanga and nearby areas. Share your location and leak details to confirm service availability before booking.

Common Waterproofing Problems in Darbhanga
Darbhanga has older homes, new residential buildings, shops and offices. Seasonal rain and high moisture can expose weak points at terrace joints, parapet walls, bathroom floors, water tanks and basement walls. A damp patch inside a room may come from a joint or pipe far from the visible stain.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drain outlets, parapet joints and cracks. The team then selects a repair method for the site. Work may include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. The aim is to stop water entry and improve drainage.

Bathroom and Toilet Waterproofing
Bathroom leakage can damage ceilings below, paint, cupboards and electrical points. OSL checks pipe joints, floor slopes, wall corners and the existing waterproof layer. Repair can include grouting, sealing, partial re-laying and a suitable coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source and may use injection grouting, crystalline waterproofing or a protective coating. Do not cover a damp wall with paint before the leak source is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and expansion joint leaks are common in buildings with open ground or water tanks nearby. OSL seals movement joints with flexible material and treats damp walls after checking the source.

How the Work Is Planned
1. Share the site location, photos and the leak problem.
2. Confirm service availability for Darbhanga and nearby areas.
3. Inspect the site and identify the water source.
4. Prepare a clear scope of work and material plan.
5. Complete the repair and test the treated area.

Frequently Asked Questions
Do you serve Darbhanga and nearby areas?
OSL accepts enquiries from Darbhanga and nearby areas. Share your location to confirm availability.
Can a bathroom leak be repaired without removing all tiles?
Sometimes. It depends on the source and the condition of the waterproof layer. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Darbhanga project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-darbhanga-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Lucknow, Uttar Pradesh',
  meta_title = 'Waterproofing Contractor in Lucknow, UP | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Lucknow, Uttar Pradesh for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals accepts waterproofing enquiries in Lucknow, Uttar Pradesh and nearby areas. Share your location and photos so the team can confirm service availability and plan a site check.

Waterproofing Needs in Lucknow
Lucknow has homes, apartments, shops, offices and older buildings. Summer heat and monsoon rain can open cracks at terrace joints, parapet walls, bathroom floors and basement walls. A leak may start at a pipe joint or a cracked slab and appear far away on a ceiling or wall.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drain outlets, parapet joints and cracks. The team selects a repair method for the site. Options include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. Good drainage is part of the repair because standing water can damage the new layer.

Bathroom and Toilet Waterproofing
Bathroom leakage can spread to ceilings, walls and nearby rooms. OSL checks pipe joints, floor slopes, wall corners and the existing waterproof layer. Repair may include grouting, sealing, partial re-laying and a new coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source before choosing injection grouting, crystalline waterproofing or a protective coating. Do not apply paint or putty over a damp wall before the leak is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and movement joint leaks are common in large buildings. OSL seals expansion joints with flexible material and treats damp walls after finding the source.

How the Work Is Planned
1. Share the location, photos and the affected area.
2. Confirm service availability for Lucknow and nearby areas.
3. Inspect the site and trace the water source.
4. Agree on the repair method, scope and material plan.
5. Complete the work and check the treated area.

Frequently Asked Questions
Do you serve Lucknow and nearby areas?
OSL accepts enquiries from Lucknow and nearby areas. Share your location to confirm availability.
Can a terrace leak be repaired without full rework?
Sometimes. It depends on the surface condition and the source of the leak. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Lucknow project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-lucknow-uttar-pradesh';

update blogs
set
  title = 'Waterproofing Contractor in Varanasi (Banaras), Uttar Pradesh',
  meta_title = 'Waterproofing Contractor in Varanasi, UP | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Varanasi, Uttar Pradesh for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  content = $content$OSL Waterproofing Solution & Chemicals handles waterproofing enquiries in Varanasi, Banaras and nearby areas. Share your location and photos so the team can confirm service availability and plan a site check.

Waterproofing Needs in Varanasi
Varanasi has older buildings, homes, guest houses, shops and offices. Many buildings sit close together, and narrow access can affect how work is planned. Water often enters at terrace joints, parapet walls, bathroom floors, water tanks and basement walls. High moisture and seasonal rain can make a small leak spread.

Roof and Terrace Waterproofing
OSL checks the roof surface, slope, drain outlets, parapet joints and cracks. The team then selects a repair method for the site. Work may include crack filling, joint sealing, brick bat coba, flexible coating or a cement-based waterproof layer. The aim is to stop water entry and improve drainage.

Bathroom and Toilet Waterproofing
Bathroom leakage can damage ceilings below, paint, cupboards and electrical points. OSL checks pipe joints, floor slopes, wall corners and the existing waterproof layer. Repair can include grouting, sealing, partial re-laying and a suitable coating.

Basement and Foundation Waterproofing
Basement and foundation seepage can be caused by groundwater, poor drainage or cracks in retaining walls. OSL inspects the source and may use injection grouting, crystalline waterproofing or a protective coating. Do not cover a damp wall with paint before the leak source is fixed.

Wall Seepage and Expansion Joints
Side wall dampness and expansion joint leaks are common in older buildings and attached structures. OSL seals movement joints with flexible material and treats damp walls after checking the source.

How the Work Is Planned
1. Share the site location, photos and the leak problem.
2. Confirm service availability for Varanasi and nearby areas.
3. Inspect the site and identify the water source.
4. Prepare a clear scope of work and material plan.
5. Complete the repair and test the treated area.

Frequently Asked Questions
Do you serve Varanasi and nearby areas?
OSL accepts enquiries from Varanasi, Banaras and nearby areas. Share your location to confirm availability.
Can a roof leak be repaired without full rework?
Sometimes. It depends on the crack, joint and surface condition. An inspection is needed before deciding.
What should I send before a site visit?
Send your location, photos of the leak and the affected area. Mention any earlier repair work.

Call OSL Waterproofing Solution & Chemicals at 7070996655 to discuss your Varanasi project.$content$,
  published = true,
  updated_at = now()
where slug = 'waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals';

-- 2. Hide the duplicate Gaya URL. next.config.ts also sends it to the canonical Gaya page.
update blogs
set published = false,
    updated_at = now()
where slug = 'waterproofing-services-in-gaya-bihar';

-- 3. Clean titles and meta descriptions for the remaining location pages.
update blogs
set
  title = 'Waterproofing Contractor in Patna, Bihar',
  meta_title = 'Waterproofing Contractor in Patna, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Patna, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to discuss your site.',
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-patna-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Buxar, Bihar',
  meta_title = 'Waterproofing Contractor in Buxar, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Buxar, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-service-contractor-company-in-buxar-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Ara, Bihar',
  meta_title = 'Waterproofing Contractor in Ara, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Ara, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-services-contractor-in-ara-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Hajipur, Bihar',
  meta_title = 'Waterproofing Contractor in Hajipur, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Hajipur, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-services-contractor-in-hajipur-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Bhagalpur, Bihar',
  meta_title = 'Waterproofing Contractor in Bhagalpur, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Bhagalpur, Bihar for roof, terrace, bathroom, basement and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-services-contractor-in-bhagalpur-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Gaya, Bihar',
  meta_title = 'Waterproofing Contractor in Gaya, Bihar | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Gaya, Bihar for roof, terrace, bathroom, basement and foundation leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-contractor-gaya-bihar';

update blogs
set
  title = 'Waterproofing Contractor in Ranchi, Jharkhand',
  meta_title = 'Waterproofing Contractor in Ranchi, Jharkhand | OSL Waterproofing',
  meta_desc = 'Waterproofing contractor in Ranchi, Jharkhand for roof, terrace, basement, bathroom and wall leakage. Call OSL Waterproofing Solution & Chemicals to confirm your site.',
  updated_at = now()
where slug = 'waterproofing-services-in-ranchi-jharkhand';

-- Remove pasted field labels from metadata fields.
update blogs
set meta_title = nullif(btrim(regexp_replace(meta_title, '^\s*(SEO\s+)?Meta\s+Title\s*:?\s*', '', 'i')), ''),
    meta_desc = nullif(btrim(regexp_replace(meta_desc, '^\s*(SEO\s+)?Meta\s+Description\s*:?\s*', '', 'i')), ''),
    updated_at = now()
where meta_title ~* '^\s*(SEO\s+)?Meta\s+Title\s*:'
   or meta_desc ~* '^\s*(SEO\s+)?Meta\s+Description\s*:';

-- Use one brand spelling across stored content.
update blogs
set title = regexp_replace(title, 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)', 'OSL Waterproofing Solution & Chemicals', 'gi'),
    content = regexp_replace(content, 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)', 'OSL Waterproofing Solution & Chemicals', 'gi'),
    meta_title = regexp_replace(meta_title, 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)', 'OSL Waterproofing Solution & Chemicals', 'gi'),
    meta_desc = regexp_replace(meta_desc, 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)', 'OSL Waterproofing Solution & Chemicals', 'gi'),
    updated_at = now()
where coalesce(title, '') ~* 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)'
   or coalesce(content, '') ~* 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)'
   or coalesce(meta_title, '') ~* 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)'
   or coalesce(meta_desc, '') ~* 'OSL\s+Waterproofing\s+Solution\s*(?:&|\||and)\s*(?:Services|Chemicals)';

commit;
