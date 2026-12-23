#!/usr/bin/env python3
"""
Derive the storefront's Gallery Series art from the brand archive.

    python3 front-end/scripts/derive-gallery-art.py ~/Documents/ORDI_THE_GALLERY_SERIES

The archive is 30 GB of Illustrator, PSD and full-resolution PNG and never
enters the repo. This writes the WebP derivatives the site imports, so when the
studio approves a new master, re-running it is the whole update.

Needs Pillow. Masters are only ever read.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageCms, ImageFilter

Image.MAX_IMAGE_PIXELS = None

if len(sys.argv) != 2:
    sys.exit(__doc__)

ARCHIVE = Path(sys.argv[1]).expanduser()
OUT = Path(__file__).resolve().parent.parent / "assets" / "gallery"

CAMPAIGN = ARCHIVE / "10_MARKETING_CAMPAIGN"
DISCOVERY = (
    CAMPAIGN
    / "03_THE_COMMERCIAL_COLLECTION"
    / "The_Art_of_Discovery_Complete_Collection_v01"
)
PORTRAITS = DISCOVERY / "05_Clean_Photographic_Masters" / "Vertical"
STILLS = DISCOVERY / "01_Editable_Master" / "Links"
BEIPU_STILLS = DISCOVERY / "01_Editable_Master" / "BEIPU_Approved" / "Links"
ARTWORK = ARCHIVE / "01_SHARED_ASSETS" / "MASTER_ARTWORKS"
EXHIBITION = CAMPAIGN / "02_THE_GALLERY_COLLECTION" / "A425_The_Final_Exhibition"

# slug -> (archive name, portrait folder, artwork revision approved in 08A.4)
FRAGRANCES = {
    "cloud-fon": ("CLOUD_FON", "03_CLOUD_FON", "v04"),
    "beipu-oolong": ("BEIPU_OOLONG", "04_BEIPU_OOLONG", "v04"),
    "sea-breeze": ("SEA_BREEZE", "02_SEA_BREEZE", "08A4"),
    "good-boy": ("GOOD_BOY", "01_GOOD_BOY", "08A4"),
    "drowning-love": ("DROWNING_LOVE", "06_DROWNING_LOVE", "v04"),
    "hot-dilf": ("HOT_DILF", "05_HOT_DILF", "v04"),
}

SRGB = ImageCms.createProfile("sRGB")


def load(path: Path) -> Image.Image:
    """Open as sRGB — some masters carry a wider profile browsers would misread."""
    im = Image.open(path)
    icc = im.info.get("icc_profile")
    im = im.convert("RGB")
    if icc:
        import io

        im = ImageCms.profileToProfile(
            im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), SRGB, outputMode="RGB"
        )
    return im


def save(src: Path, dest: Path, width: int, quality: int = 80) -> None:
    im = load(src)
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{dest.relative_to(OUT.parent)}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")


for slug, (name, folder, revision) in FRAGRANCES.items():
    out = OUT / slug
    is_beipu = slug == "beipu-oolong"
    stills = BEIPU_STILLS if is_beipu else STILLS
    prefix = "" if is_beipu else f"{name}_"

    save(PORTRAITS / folder / "50ML" / f"01_{name}_Signature_Portrait_50ML.png", out / "portrait-50.webp", 1440)
    save(PORTRAITS / folder / "12ML" / f"01_{name}_Travel_Portrait_12ML.png", out / "portrait-12.webp", 1440)
    save(stills / f"{prefix}Detail_50.png", out / "object-50.webp", 1600)
    save(stills / f"{prefix}Detail_12.png", out / "object-12.webp", 1600)
    save(stills / f"{prefix}Profile.png", out / "material.webp", 1200)
    save(stills / ("Ritual.png" if is_beipu else f"{prefix}Experience.png"), out / "moment.webp", 1400)

    if revision == "08A4":
        painting = f"ORDI_{name}_POSTCARD_08A4_FINAL.png"
        panorama = f"ORDI_{name}_PANORAMA_08A4_FINAL.png"
    else:
        painting = f"ORDI_{name}_POSTCARD_MASTER_v02.png"
        panorama = f"ORDI_{name}_PANORAMIC_STANDARD_{revision}.png"
    save(ARTWORK / "POSTCARD_FINAL" / painting, out / "painting.webp", 1200, 82)
    save(ARTWORK / "SLEEVE_FINAL" / panorama, out / "panorama.webp", 2560, 82)

# The six together. Wide for landscape screens, the centre panel for phones.
# The master stops just above the cartons, so the wall is carried on upward to
# leave a clear field for the headline: only blurred plaster is added, and the
# photographed products are untouched.
CLEAN = load(EXHIBITION / "02_Final_Panorama" / "ORDI_A425_Clean_6480x2880.png")


def raise_wall(im: Image.Image, extra: int) -> Image.Image:
    """Continue the plaster `extra` pixels above the frame."""
    # Drawn out of the top edge along the angle of the sunbeams, so they enter
    # from outside the frame. Mirroring the wall would bend them back instead.
    beam = 2.2  # pixels across for every pixel down
    reach = im.width + round(beam * extra)
    edge = im.crop((0, 0, im.width, 16)).resize((im.width, 1), Image.BOX).resize((im.width, 64))
    edge = edge.filter(ImageFilter.GaussianBlur(im.width // 200))
    row = Image.new("RGB", (reach, 1), edge.getpixel((im.width - 1, 32)))
    row.paste(edge.crop((0, 32, im.width, 33)), (0, 0))
    wall = row.resize((reach, extra)).transform(
        (im.width, extra),
        Image.Transform.AFFINE,
        (1, -beam, beam * extra, 0, 1, 0),
        Image.BILINEAR,
    )
    soft = wall.filter(ImageFilter.GaussianBlur(im.width // 30))
    # True to the photograph at the seam, softer further up.
    ramp = Image.linear_gradient("L").resize((im.width, extra))
    wall = Image.composite(wall, soft, ramp)
    # A little grain, so the flat field does not band next to real plaster.
    grain = Image.effect_noise((im.width, extra), 9).convert("RGB")
    wall = Image.blend(wall, ImageChops.overlay(wall, grain), 0.5)
    out = Image.new("RGB", (im.width, im.height + extra))
    out.paste(wall, (0, 0))
    out.paste(im, (0, extra))
    return out


def save_image(im: Image.Image, dest: Path, quality: int) -> None:
    im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{dest.relative_to(OUT.parent)}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")


wide = raise_wall(CLEAN.resize((3240, 1440), Image.LANCZOS), 600)
save_image(wide, OUT / "exhibition-wide.webp", 82)
centre = CLEAN.crop((2160, 0, 4320, 2880)).resize((1440, 1920), Image.LANCZOS)
save_image(raise_wall(centre, 900), OUT / "exhibition-tall.webp", 82)

# The card shown when a link to the site is shared. JPEG: not every chat app
# previews WebP.
card = wide.crop((0, wide.height - 1701, 3240, wide.height)).resize((1200, 630), Image.LANCZOS)
card.save(OUT.parent.parent / "app" / "opengraph-image.jpg", quality=86, optimize=True)

# A Study of Tea, chapter nine — the only campaign still without baked-in type
# that holds the carton, the bottle and the tea table in one frame.
save(
    CAMPAIGN / "01_BEIPU_OOLONG/06_INSTAGRAM_POSTS/POST_09_THE_GALLERY_EXPERIENCE/BEIPU_POST09_04_THE_COLLECTION_v02.jpg",
    OUT / "beipu-oolong" / "tea-table.webp",
    1440,
    84,
)

# Journal entry JRN.004, from the nine-chapter "A Study of Tea" campaign.
TEA = CAMPAIGN / "01_BEIPU_OOLONG" / "03_SOURCE_IMAGES"
JOURNAL = OUT.parent / "journal"
# Cropped low, so the loose tea survives the 5:4 frame on the journal index.
table = load(TEA / "POST_01_THE_ORIGIN" / "BEIPU_POST01_SOURCE_A_TEA_TABLE_v01.png")
save_image(table.crop((0, 420, 1122, 1402)), JOURNAL / "beipu-oolong_feature_article.webp", 88)
# All four notes in one frame: tea, wood, hay and the linen that stands for musk.
notes = load(TEA / "POST_07_THE_OLFACTORY_STUDY" / "BEIPU_POST07_SOURCE_A_THE_OLFACTORY_STUDY_v01.png")
save_image(notes.crop((0, 560, 1122, 1191)), JOURNAL / "jrn-004.webp", 88)
