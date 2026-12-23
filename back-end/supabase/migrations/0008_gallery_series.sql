-- ============================================================================
-- ORDI — 0008 The Gallery Series
-- The rebrand, in data. Three changes, all runnable more than once:
--
--   1. BEIPU OOLONG joins the catalogue as N°02.
--   2. The collection is renumbered to the order on the collectible postcards.
--   3. HOT DILF takes its approved gender-neutral story; hues follow the
--      paintings on the new sleeves.
--
-- BEIPU OOLONG launches at the CLOUD FON prices: 1,690 THB for 50 ml and
-- 590 THB for 12 ml. Existing rows are left alone, so edits made in the
-- dashboard survive.
--
-- ORDER MATTERS: deploy the rebranded storefront first. The version before it
-- has no artwork for BEIPU OOLONG and would list it with an empty frame.
-- ============================================================================

insert into public.products (
  id, name, number, tagline_en, tagline_th, family_en, family_th,
  story_en, story_th, notes_top, notes_heart, notes_base,
  status, hue, featured, published, sort_order
) values (
  'beipu-oolong',
  'BEIPU OOLONG',
  'N°02',
  'A study of what remains, and what we become.',
  'สำรวจสิ่งที่ยังคงอยู่ และสิ่งที่เราค่อย ๆ กลายเป็น',
  'Tea · Dry Woods · Soft Musk',
  'ชา · ไม้แห้ง · มัสก์นุ่ม',
  'Some things are not meant to be forgotten, but understood. Inspired by the tea heritage of Beipu, Taiwan, this fragrance explores the quiet beauty of transformation. Like tea leaves shaped by time, we are shaped by the things we experience. Through the dry character of oolong tea, the warmth of wood and the softness of hay and musk, we learn that growth is not about leaving the past behind, but learning to see it differently.',
  'บางสิ่งไม่ได้มีไว้ให้ลืม แต่มีไว้ให้เข้าใจ น้ำหอมกลิ่นนี้ได้แรงบันดาลใจจากวัฒนธรรมชาของเป่ยผู่ ไต้หวัน สำรวจความงามเงียบ ๆ ของการเปลี่ยนแปลง เหมือนใบชาที่เวลาค่อย ๆ หล่อหลอม เราเองก็ถูกหล่อหลอมด้วยสิ่งที่ผ่านเข้ามา ความแห้งของชาอู่หลง ความอุ่นของไม้ และความนุ่มของหญ้าแห้งกับมัสก์ บอกเราว่าการเติบโตไม่ใช่การทิ้งอดีตไว้ข้างหลัง แต่คือการเรียนรู้ที่จะมองมันใหม่',
  '{}',
  array['Bai Hao Oolong Tea', 'Dry Wood', 'Hay', 'Soft Musk'],
  '{}',
  'available',
  '#2C2616',
  false,
  true,
  1
)
on conflict (id) do nothing;

insert into public.product_sizes (product_id, ml, price, sort_order) values
  ('beipu-oolong', 50, 1690, 0),
  ('beipu-oolong', 12,  590, 1)
on conflict (product_id, ml) do nothing;

update public.products p
   set number = v.number, sort_order = v.sort_order, hue = v.hue
  from (values
    ('cloud-fon',     'N°01', 0, '#1C2A20'),
    ('beipu-oolong',  'N°02', 1, '#2C2616'),
    ('sea-breeze',    'N°03', 2, '#C3CBBF'),
    ('good-boy',      'N°04', 3, '#A65314'),
    ('drowning-love', 'N°05', 4, '#123F38'),
    ('hot-dilf',      'N°06', 5, '#2B130B')
  ) as v(id, number, sort_order, hue)
 where p.id = v.id;

update public.products
   set tagline_en = 'Quiet confidence that never chases attention.',
       tagline_th = 'ความมั่นใจเงียบ ๆ ที่ไม่ต้องไล่ตามความสนใจ',
       story_en   = 'HOT DILF is the scent of quiet confidence — the kind that never chases attention, yet effortlessly draws it. Warm, boozy, and quietly dangerous, this fragrance captures the moment after midnight, when confidence speaks louder than words. Sweetness meets darkness, refined by experience and grounded by calm dominance.',
       story_th   = 'HOT DILF คือกลิ่นของความมั่นใจเงียบ ๆ แบบที่ไม่ต้องไล่ตามความสนใจ แต่ดึงดูดได้โดยไม่ต้องพยายาม อบอุ่น เข้ม และอันตรายอย่างเงียบสงบ น้ำหอมนี้จับช่วงเวลาหลังเที่ยงคืน เมื่อความมั่นใจดังกว่าคำพูด ความหวานปะทะกับความมืด ขัดเกลาด้วยประสบการณ์ และตั้งมั่นบนความเด่นชัดที่นิ่งสงบ'
 where id = 'hot-dilf';

-- The spotlight is a single slot; clear it before handing it over.
update public.products set featured = false where featured and id <> 'beipu-oolong';
update public.products set featured = true  where id = 'beipu-oolong';
