import type { StaticImageData } from 'next/image'
import type { Bilingual, Product } from '@/types/product'
import CloudFonPortrait50 from '@/assets/gallery/cloud-fon/portrait-50.webp'
import CloudFonPortrait12 from '@/assets/gallery/cloud-fon/portrait-12.webp'
import CloudFonObject50 from '@/assets/gallery/cloud-fon/object-50.webp'
import CloudFonObject12 from '@/assets/gallery/cloud-fon/object-12.webp'
import CloudFonPainting from '@/assets/gallery/cloud-fon/painting.webp'
import CloudFonPanorama from '@/assets/gallery/cloud-fon/panorama.webp'
import CloudFonMaterial from '@/assets/gallery/cloud-fon/material.webp'
import CloudFonMoment from '@/assets/gallery/cloud-fon/moment.webp'
import BeipuPortrait50 from '@/assets/gallery/beipu-oolong/portrait-50.webp'
import BeipuPortrait12 from '@/assets/gallery/beipu-oolong/portrait-12.webp'
import BeipuObject50 from '@/assets/gallery/beipu-oolong/object-50.webp'
import BeipuObject12 from '@/assets/gallery/beipu-oolong/object-12.webp'
import BeipuPainting from '@/assets/gallery/beipu-oolong/painting.webp'
import BeipuPanorama from '@/assets/gallery/beipu-oolong/panorama.webp'
import BeipuMaterial from '@/assets/gallery/beipu-oolong/material.webp'
import BeipuMoment from '@/assets/gallery/beipu-oolong/moment.webp'
import SeaBreezePortrait50 from '@/assets/gallery/sea-breeze/portrait-50.webp'
import SeaBreezePortrait12 from '@/assets/gallery/sea-breeze/portrait-12.webp'
import SeaBreezeObject50 from '@/assets/gallery/sea-breeze/object-50.webp'
import SeaBreezeObject12 from '@/assets/gallery/sea-breeze/object-12.webp'
import SeaBreezePainting from '@/assets/gallery/sea-breeze/painting.webp'
import SeaBreezePanorama from '@/assets/gallery/sea-breeze/panorama.webp'
import SeaBreezeMaterial from '@/assets/gallery/sea-breeze/material.webp'
import SeaBreezeMoment from '@/assets/gallery/sea-breeze/moment.webp'
import GoodBoyPortrait50 from '@/assets/gallery/good-boy/portrait-50.webp'
import GoodBoyPortrait12 from '@/assets/gallery/good-boy/portrait-12.webp'
import GoodBoyObject50 from '@/assets/gallery/good-boy/object-50.webp'
import GoodBoyObject12 from '@/assets/gallery/good-boy/object-12.webp'
import GoodBoyPainting from '@/assets/gallery/good-boy/painting.webp'
import GoodBoyPanorama from '@/assets/gallery/good-boy/panorama.webp'
import GoodBoyMaterial from '@/assets/gallery/good-boy/material.webp'
import GoodBoyMoment from '@/assets/gallery/good-boy/moment.webp'
import DrowningLovePortrait50 from '@/assets/gallery/drowning-love/portrait-50.webp'
import DrowningLovePortrait12 from '@/assets/gallery/drowning-love/portrait-12.webp'
import DrowningLoveObject50 from '@/assets/gallery/drowning-love/object-50.webp'
import DrowningLoveObject12 from '@/assets/gallery/drowning-love/object-12.webp'
import DrowningLovePainting from '@/assets/gallery/drowning-love/painting.webp'
import DrowningLovePanorama from '@/assets/gallery/drowning-love/panorama.webp'
import DrowningLoveMaterial from '@/assets/gallery/drowning-love/material.webp'
import DrowningLoveMoment from '@/assets/gallery/drowning-love/moment.webp'
import HotDilfPortrait50 from '@/assets/gallery/hot-dilf/portrait-50.webp'
import HotDilfPortrait12 from '@/assets/gallery/hot-dilf/portrait-12.webp'
import HotDilfObject50 from '@/assets/gallery/hot-dilf/object-50.webp'
import HotDilfObject12 from '@/assets/gallery/hot-dilf/object-12.webp'
import HotDilfPainting from '@/assets/gallery/hot-dilf/painting.webp'
import HotDilfPanorama from '@/assets/gallery/hot-dilf/panorama.webp'
import HotDilfMaterial from '@/assets/gallery/hot-dilf/material.webp'
import HotDilfMoment from '@/assets/gallery/hot-dilf/moment.webp'
import BeipuTeaTable from '@/assets/gallery/beipu-oolong/tea-table.webp'

/**
 * The Gallery Series — every bundled image of a fragrance, plus the few words
 * that belong to the image rather than to the product.
 *
 * Product copy, prices and notes live in Supabase and are edited from the
 * dashboard. What is here changes only when the studio approves new artwork:
 * re-run `scripts/derive-gallery-art.py` against the brand archive.
 */
/** The two bottles every fragrance is photographed in. */
export type BottleSize = 50 | 12

export type FragranceArt = {
  /** Bottle and carton, upright, 3:4. The frame every product card uses. */
  portrait: Record<BottleSize, StaticImageData>
  /** The same pair laid flat, seen from above. */
  object: Record<BottleSize, StaticImageData>
  /** The portrait painting — the artwork on the collectible postcard. */
  painting: StaticImageData
  /** The landscape painting that wraps the 50 ml sleeve. */
  panorama: StaticImageData
  /** Close study of the lead note. */
  material: StaticImageData
  /** The scene the scent belongs to, titled by `momentTitle`. */
  moment: StaticImageData
  /** Replaces `moment` in the home-page feature when a campaign still exists. */
  campaign?: StaticImageData
  momentTitle: Bilingual
  momentLine: Bilingual
  /** What the painting shows, for alt text. */
  paintingAlt: Bilingual
  /** The name in its own script, as printed on the label. */
  nativeName?: { text: string; lang: string }
}

const gallery: Record<string, FragranceArt> = {
  'cloud-fon': {
    portrait: { 50: CloudFonPortrait50, 12: CloudFonPortrait12 },
    object: { 50: CloudFonObject50, 12: CloudFonObject12 },
    painting: CloudFonPainting,
    panorama: CloudFonPanorama,
    material: CloudFonMaterial,
    moment: CloudFonMoment,
    momentTitle: { en: 'When the rain stops.', th: 'เมื่อฝนหยุดตก' },
    momentLine: {
      en: 'Cool cotton and white musk, warm against the skin.',
      th: 'ผ้าฝ้ายเย็น ๆ กับไวต์มัสก์ ค่อย ๆ อุ่นขึ้นบนผิว',
    },
    paintingAlt: {
      en: 'White magnolias and wet leaves after rain',
      th: 'แมกโนเลียสีขาวกับใบไม้เปียกหลังฝน',
    },
  },
  'beipu-oolong': {
    portrait: { 50: BeipuPortrait50, 12: BeipuPortrait12 },
    object: { 50: BeipuObject50, 12: BeipuObject12 },
    painting: BeipuPainting,
    panorama: BeipuPanorama,
    material: BeipuMaterial,
    moment: BeipuMoment,
    campaign: BeipuTeaTable,
    momentTitle: { en: 'The quiet ritual of tea.', th: 'พิธีชงชาอันเงียบงัน' },
    momentLine: {
      en: 'A dry tea scent with woody warmth and soft musk.',
      th: 'กลิ่นชาแห้ง ความอุ่นของไม้ และมัสก์นุ่ม ๆ',
    },
    paintingAlt: {
      en: 'A tea table with a lidded bowl, a cup and tea flowers',
      th: 'โต๊ะชา ถ้วยมีฝา จอกชา และดอกชา',
    },
    nativeName: { text: '北埔烏龍', lang: 'zh-Hant' },
  },
  'sea-breeze': {
    portrait: { 50: SeaBreezePortrait50, 12: SeaBreezePortrait12 },
    object: { 50: SeaBreezeObject50, 12: SeaBreezeObject12 },
    painting: SeaBreezePainting,
    panorama: SeaBreezePanorama,
    material: SeaBreezeMaterial,
    moment: SeaBreezeMoment,
    momentTitle: { en: 'Before we called it love.', th: 'ก่อนที่เราจะเรียกมันว่ารัก' },
    momentLine: {
      en: 'Mandarin and pear meet soft jasmine in the evening air.',
      th: 'แมนดารินและลูกแพร์ พบมะลิบางเบาในอากาศยามเย็น',
    },
    paintingAlt: {
      en: 'Pears, jasmine and a sealed letter beside the sea',
      th: 'ลูกแพร์ ดอกมะลิ และจดหมายริมทะเล',
    },
  },
  'good-boy': {
    portrait: { 50: GoodBoyPortrait50, 12: GoodBoyPortrait12 },
    object: { 50: GoodBoyObject50, 12: GoodBoyObject12 },
    painting: GoodBoyPainting,
    panorama: GoodBoyPanorama,
    material: GoodBoyMaterial,
    moment: GoodBoyMoment,
    momentTitle: { en: 'Sunday, sleeves rolled up.', th: 'วันอาทิตย์ พับแขนเสื้อขึ้น' },
    momentLine: {
      en: 'Bright yuzu gives way to sweet banana, milk and clean musk.',
      th: 'ยูซุสดใส ก่อนคลายเป็นกล้วยหวาน นม และมัสก์สะอาด',
    },
    paintingAlt: {
      en: 'A yuzu resting on a banana in warm orange light',
      th: 'ยูซุวางบนกล้วยในแสงสีส้มอุ่น',
    },
  },
  'drowning-love': {
    portrait: { 50: DrowningLovePortrait50, 12: DrowningLovePortrait12 },
    object: { 50: DrowningLoveObject50, 12: DrowningLoveObject12 },
    painting: DrowningLovePainting,
    panorama: DrowningLovePanorama,
    material: DrowningLoveMaterial,
    moment: DrowningLoveMoment,
    momentTitle: { en: 'Still holding on.', th: 'ยังไม่ปล่อยมือ' },
    momentLine: {
      en: 'Sandalwood and tobacco surround a soft white floral note.',
      th: 'ไม้จันทน์และยาสูบ โอบดอกไม้ขาวที่นุ่มละมุน',
    },
    paintingAlt: {
      en: 'Two pieces of wood bound with twine, sinking through green water',
      th: 'ไม้สองชิ้นผูกเชือกไว้ด้วยกัน จมอยู่ในน้ำสีเขียวลึก',
    },
  },
  'hot-dilf': {
    portrait: { 50: HotDilfPortrait50, 12: HotDilfPortrait12 },
    object: { 50: HotDilfObject50, 12: HotDilfObject12 },
    painting: HotDilfPainting,
    panorama: HotDilfPanorama,
    material: HotDilfMaterial,
    moment: HotDilfMoment,
    momentTitle: { en: 'A little past midnight.', th: 'หลังเที่ยงคืนไปนิดเดียว' },
    momentLine: {
      en: 'Cognac and dark vanilla settle into smoky wood.',
      th: 'คอนญักและวานิลลาเข้ม ค่อย ๆ จมลงในไม้รมควัน',
    },
    paintingAlt: {
      en: 'A cognac glass, a cigar and a lamp on a dark wood table',
      th: 'แก้วคอนญัก ซิการ์ และโคมไฟบนโต๊ะไม้สีเข้ม',
    },
  },
}

/** Undefined for fragrances created in the dashboard, which carry no bundled art. */
export function getFragranceArt(productId: string): FragranceArt | undefined {
  return gallery[productId]
}

/**
 * The frame a product leads with. Art uploaded from the dashboard wins, then
 * the bundled portrait; undefined renders the placeholder.
 *
 * An upload is a single photograph of the 50 ml, so it never stands in for the
 * 12 ml — that would show a shopper the wrong bottle.
 */
export function getProductImage(
  product: Pick<Product, 'id' | 'image_url'>,
  size: BottleSize = 50
): StaticImageData | string | undefined {
  const bundled = gallery[product.id]?.portrait[size]
  if (size === 12) return bundled ?? product.image_url ?? undefined
  return product.image_url ?? bundled
}
