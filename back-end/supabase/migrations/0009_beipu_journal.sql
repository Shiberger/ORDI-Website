-- ============================================================================
-- ORDI — 0009 Journal: BEIPU OOLONG
-- Data only. An existing row is left alone, so edits made in the dashboard
-- survive a second run.
--
-- ORDER MATTERS: deploy the storefront first. The version before it shows the
-- CLOUD FON photograph beside whichever entry is newest on /journal. Redeploy
-- or save the entry in the dashboard afterwards: / and /journal have no timer.
-- ============================================================================

insert into public.journal_entries (
  id, slug, number, date, title_en, title_th, excerpt_en, excerpt_th,
  body_en, body_th, body2_en, body2_th, readtime, published
) values (
  'j04',
  'beipu-oolong-what-the-leaf-keeps',
  'JRN.004',
  '2026.12.24',
  'BEIPU OOLONG and what the leaf keeps',
  'BEIPU OOLONG กับสิ่งที่ใบชาเก็บไว้',
  'A tea leaf is picked green, and then everything happens to it. It wilts. It is turned by hand, dried, and left to curl in on itself. By the time it reaches the cup it looks nothing like it did on the branch, and it has never smelled more like itself. BEIPU OOLONG begins there.',
  'ใบชาถูกเด็ดตั้งแต่ยังเขียว แล้วหลังจากนั้นก็ต้องผ่านอะไรอีกมาก ถูกผึ่งจนเฉา ถูกพลิกด้วยมือ แห้งลง แล้วค่อย ๆ ม้วนตัวเข้าหากัน กว่าจะมาถึงถ้วย หน้าตาแทบไม่เหลือเค้าใบเดิมบนกิ่ง แต่กลิ่นกลับเป็นตัวเองที่สุด BEIPU OOLONG เริ่มต้นจากตรงนั้น',
  'A tea leaf is picked green, and then everything happens to it. It wilts. It is turned by hand, dried, and left to curl in on itself. By the time it reaches the cup it looks nothing like it did on the branch, and it has never smelled more like itself. BEIPU OOLONG begins there.',
  'ใบชาถูกเด็ดตั้งแต่ยังเขียว แล้วหลังจากนั้นก็ต้องผ่านอะไรอีกมาก ถูกผึ่งจนเฉา ถูกพลิกด้วยมือ แห้งลง แล้วค่อย ๆ ม้วนตัวเข้าหากัน กว่าจะมาถึงถ้วย หน้าตาแทบไม่เหลือเค้าใบเดิมบนกิ่ง แต่กลิ่นกลับเป็นตัวเองที่สุด BEIPU OOLONG เริ่มต้นจากตรงนั้น',
  'Beipu is a small township in Hsinchu, in the north of Taiwan, known for a tea called Bai Hao Oolong. Bai hao means white down, after the pale hairs on the youngest buds. You may have met the same tea under another name, Oriental Beauty.

What makes it unusual is an insect. In summer, tiny green leafhoppers feed on the young leaves. On most farms that would be a ruined crop. Here the plant answers each bite by changing its own chemistry, and once the bitten leaves are oxidised and dried, they are the ones that smell of honey and ripe fruit. The best part of the scent comes from the mark.

It is hard to know that about a leaf and not think about people. Everyone carries something that happened to them. We spend years trying to put it down, and by then it is already in how we speak, who we trust, the way we look after someone. Some things are not meant to be forgotten, but understood.

BEIPU OOLONG is our reading of that tea in perfume. It has four notes, and we list them side by side because none of them leads. Bai Hao Oolong Tea is the dry leaf, before the water. Dry Wood is the table it sits on, still warm from the afternoon. Hay is thin and sunlit. Soft Musk is the linen underneath, and it takes the edge off everything else.

The painting shows the same table. There is a lidded bowl, a cup, loose leaves, tea flowers. On the sleeve you only see part of it, enough to make you turn the box. The whole picture is on the postcard. A cup of tea goes cold in half an hour. In the painting, the light is still on the rim.

Pour water over a dried leaf and it opens again. It does not go back to being green. It opens into something else, with every fold still in it.

A study of what remains, and what we become. — ORDI',
  'เป่ยผู่เป็นตำบลเล็ก ๆ ในซินจู๋ ทางตอนเหนือของไต้หวัน มีชื่อเรื่องชาที่เรียกว่า ไป๋หาวอู่หลง (Bai Hao Oolong) คำว่าไป๋หาวหมายถึงขนอ่อนสีขาวบนยอดชา บางคนอาจเคยดื่มชาตัวเดียวกันนี้ในชื่อ Oriental Beauty

สิ่งที่ทำให้ชานี้ไม่เหมือนใครคือแมลง ทุกฤดูร้อน เพลี้ยจักจั่นตัวเขียวเล็ก ๆ จะมากัดกินใบอ่อน ถ้าเป็นไร่อื่น นั่นคือผลผลิตที่เสียไปแล้ว แต่ต้นชาตอบรับรอยกัดด้วยการเปลี่ยนสารในใบของตัวเอง พอผ่านการหมักและทำให้แห้ง ใบที่ถูกกัดนี่แหละที่หอมเหมือนน้ำผึ้งกับผลไม้สุก กลิ่นที่ดีที่สุดของมันมาจากรอยแผล

รู้เรื่องนี้แล้วก็อดนึกถึงคนไม่ได้ ทุกคนมีเรื่องที่เคยเกิดขึ้นกับตัวเอง เราใช้เวลาหลายปีพยายามวางมันลง กว่าจะรู้ตัว มันก็อยู่ในวิธีที่เราพูด ในคนที่เราเลือกไว้ใจ และในวิธีที่เราดูแลใครสักคนไปแล้ว บางสิ่งไม่ได้มีไว้ให้ลืม แต่มีไว้ให้เข้าใจ

BEIPU OOLONG คือชาตัวนั้นในแบบที่เราตีความเป็นน้ำหอม มีสี่โน้ต และเราเขียนเรียงไว้ข้างกัน เพราะไม่มีโน้ตไหนนำโน้ตไหน Bai Hao Oolong Tea คือใบชาแห้งก่อนเจอน้ำ Dry Wood คือโต๊ะไม้ที่ยังอุ่นจากแดดบ่าย Hay บางเบาและมีแดดอยู่ในนั้น ส่วน Soft Musk คือผ้าลินินที่รองอยู่ข้างใต้ คอยทำให้ทุกอย่างนุ่มลง

ภาพวาดของกลิ่นนี้ก็คือโต๊ะตัวเดียวกัน มีถ้วยชามีฝา ถ้วยใบเล็ก ใบชาที่โรยอยู่ และดอกชา บนปลอกกล่องเราเห็นแค่บางส่วน พอให้อยากหมุนดูอีกด้าน ส่วนภาพเต็มอยู่บนโปสการ์ด ชาหนึ่งถ้วยเย็นลงในครึ่งชั่วโมง แต่ในภาพ แสงยังอยู่ที่ขอบถ้วย

พอรินน้ำลงบนใบชาแห้ง ใบจะคลี่ออกอีกครั้ง มันไม่ได้กลับไปเขียวเหมือนเดิม แต่คลี่ออกเป็นอีกอย่างหนึ่ง โดยที่ทุกรอยพับยังอยู่ครบ

สำรวจสิ่งที่ยังคงอยู่ และสิ่งที่เราค่อย ๆ กลายเป็น — ORDI',
  '3 min',
  true
)
on conflict (id) do nothing;
