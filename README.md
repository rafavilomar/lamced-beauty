# LAMCED BEAUTY — Website

Official website for LAMCED BEAUTY (*Six Women. One Beauty.*). Static HTML/CSS/JS, no build step, no dependencies. Site copy is in Spanish; code and docs are in English.

## Run locally

Open `index.html` in a browser, or serve the folder (needed for the video modal to detect `.mp4` files):

```bash
cd ~/dev/lamced-beauty
python3 -m http.server 8080   # then open http://localhost:8080
```

## Structure

```
index.html            Page markup (all sections)
assets/css/styles.css Brand tokens + styles (palette defined on :root)
assets/js/main.js     Product data, cart drawer, filters, video modal, newsletter
assets/img/           Brand photos (AI-generated with Gemini, prompts in prompts/images.md)
assets/img/posters/   9:16 video covers (frames from the videos)
assets/img/social/    1:1 Instagram-style brand cards (generated)
videos/               The three reels (.mp4), originals in videos/source/
prompts/              Image and video generation prompts + reference images
tools/build_social.py Generator for the Instagram brand cards
```

## Brand palette

| Token          | Hex       | Use                                            |
|----------------|-----------|------------------------------------------------|
| `--dusty-rose` | `#975854` | Headings, featured backgrounds, banners        |
| `--blush`      | `#D9AAA5` | Secondary buttons, cards, soft backgrounds     |
| `--nude`       | `#E8D1BF` | Product backgrounds, info blocks               |
| `--rose-gold`  | `#B98972` | Icons, borders, premium details                |
| `--ivory`      | `#FAF5F0` | Main page background                           |

Fonts: Cormorant Garamond (headings), Great Vibes (script tagline), Montserrat (body).

## Sections

Announcement bar · Header + cart · Hero · Benefits · Products (filterable) · Kit Esenciales · Videos · Beauty tips · About (Nosotras) · Instagram · FAQ (`#preguntas`, `#envios`, `#devoluciones`) · Contact (`#contacto`) · Newsletter · Footer.

## Videos

Five vertical reels (with voice) are rendered from the `VIDEOS` array in `assets/js/main.js`. Clicking a card opens a pop-up with just the video.

| Slug | Story |
|------|-------|
| `01-lista-para-despegar` | Flight attendant gets ready in five minutes |
| `03-mama-en-modo-turbo` | Mom does Lift, Define and Kiss in the car |
| `04-mirada-en-60-segundos` | Eye-look tutorial: Lift + Define |
| `05-tu-rutina-esencial` | Full routine at the vanity, from bare face to ready (30 s) |
| `06-me-quede-dormida` | Overslept: quick makeup and out the door (20 s) |

The untouched originals are in `videos/source/`. The site copies are re-encoded for a fast start on the web, and each poster in `assets/img/posters/` is a frame from its video. To replace a video, keep the same file name:

```bash
ffmpeg -i new.mp4 -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart videos/<slug>.mp4
ffmpeg -ss 2.5 -i new.mp4 -frames:v 1 -vf scale=720:1280 -q:v 3 assets/img/posters/<slug>.jpg
```

## Instagram cards

```bash
python3 tools/build_social.py
```

Requires Google Chrome (renders the cards with the brand web fonts), Pillow, and internet for Google Fonts. `tools/.build/` is a scratch folder and can be deleted.

## TODO before launch

- Final prices in RD$ (current ones in `PRODUCTS` / `KIT` and the kit block in `index.html` are placeholders, including Rubor's RD$1,250)
- Rubor product photo (`assets/img/p-rubor.jpg`, prompt in `prompts/images.md`); until it exists the card shows a branded placeholder. Then set its `img` in `PRODUCTS`
- Decide whether the Kit Esenciales should include Rubor (it currently lists the original five)
- Checkout / e-commerce backend: checkout is **simulated** (collects delivery data and a payment method, shows a fake order number, empties the cart; nothing is sent or charged)
- Newsletter provider: subscription is **simulated** (shows a success message, nothing is sent)
- Confirm FAQ policies (shipping times, RD$3,000 free-shipping threshold, 15-day returns, payment methods)
- Contact form backend: sending is **simulated** (shows a success message, nothing is sent)
- Videos 01, 03, 04 carry the generator's "creatify" watermark: re-export them without it and replace the files in `videos/source/` + `videos/` (same names)
