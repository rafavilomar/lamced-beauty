# LAMCED BEAUTY — Image prompts (Gemini / Nano Banana)

Prompts for every image slot on the website. Written for **Gemini image generation (Nano Banana)** but they work in any image model (Imagen, Midjourney, GPT Image, Firefly).

## How to use

1. **Attach references** to every prompt (Gemini lets you add images to the chat):
   - `references/logo.jpg`: the LAMCED BEAUTY logo (the line-art woman, the wordmark, "Six Women. One Beauty.")
   - `references/collection.jpg`: the product mockup (Skin, Define, Sculpt, Kiss, Lift)
   Then say: *"Use the attached images as the exact reference for the packaging and logo."*
2. **Paste the BRAND STYLE block** at the end of each prompt (or once at the start of the chat, then say "same style").
3. **Set the aspect ratio** listed for each image (Gemini: say "aspect ratio 4:5", or pick it in the UI).
4. **Logos and text:** image models still misspell small text. Ask for **no text** except where noted, and add the logo later in Canva/Figma if needed.
5. **Save the file with the name shown** and drop it in `assets/img/`. It replaces the current image automatically (same file name = no code changes).

### BRAND STYLE (append to every prompt)

> Brand: LAMCED BEAUTY, an elegant, feminine, modern makeup line. Packaging: dusty-rose (#975854) and blush pink matte cases with polished rose-gold metal caps and accents, a small line-art woman logo. Color palette: dusty rose #975854, blush pink #D9AAA5, nude champagne #E8D1BF, rose gold #B98972, ivory #FAF5F0. Lighting: soft, warm, diffused, luxury editorial. Photorealistic, high-end beauty campaign photography, shallow depth of field, clean composition, no clutter, no extra text, no watermarks.

### Models (keep consistent)

Use a diverse cast of Latina / Caribbean women (the brand is from the Dominican Republic), natural skin texture, no heavy retouching. If you want the same model across images, generate the **Model reference** first and attach it to the next prompts: *"Use the attached woman as the model, same face."*

---

## 0. Model reference (generate first, optional)

**File:** `references/model-main.jpg` · **Ratio:** 4:5

> Studio beauty portrait of a 27-year-old Dominican woman with warm medium-tan skin, long dark brown wavy hair, soft brown eyes, natural brows, fresh dewy makeup with nude-pink lips. Head-and-shoulders, three-quarter angle, soft smile, ivory silk top, small rose-gold hoop earrings. Plain blush pink background. Neutral expression reference photo for character consistency.

---

## 1. Hero — main banner

**File:** `hero-collection.jpg` · **Ratio:** 16:10 (≈1600×1000) · **Where:** top of the homepage, shown inside an arch frame (keep the subject centered)

> Luxury still life of the complete LAMCED BEAUTY makeup collection arranged on a white marble vanity: a frosted glass foundation bottle with rose-gold pump (Skin), a slim dusty-rose liquid eyeliner pen (Define), an open round rose-gold contour compact with a two-tone powder (Sculpt), a rose-gold bullet lipstick in mauve-pink with its dusty-rose case (Kiss), and a rose-gold eyelash curler with blush-pink handles (Lift). Behind them a softly lit dusty-rose arch backdrop with a glowing edge, pink roses in a crystal vase on the left, makeup brushes in a ribbed glass jar on the right. Warm golden hour light.

## 2. Product photos (product grid)

**Ratio:** 4:5 (≈1000×1250) · **Where:** product cards. Same setup for all five so the grid feels like one shoot.

**Tip:** attach one of the existing product photos (for example `assets/img/p-kiss.jpg`) and say *"same setup, lighting and marble pedestal as the attached photo"* so a new product matches the others.

Shared setup to include in each: *"Single product hero shot, centered, on a nude champagne (#E8D1BF) seamless background with a soft blush gradient, a small round marble pedestal, a soft reflection, a few scattered pink rose petals, gentle shadow to the right."*

| File | Prompt (add the shared setup) |
|---|---|
| `p-skin.jpg` | A frosted glass liquid foundation bottle, 30 ml, with a polished rose-gold pump and cap, warm beige liquid visible inside, a small line-art logo on the glass. A small swatch of foundation smeared on the marble next to it. |
| `p-define.jpg` | A slim dusty-rose liquid eyeliner pen with rose-gold accents, cap off, showing a fine black felt tip, laid diagonally; a precise black eyeliner stroke swatched on the marble. |
| `p-sculpt.jpg` | An open round rose-gold compact with a mirror lid, containing a two-tone contour powder (cool taupe and warm bronze), a fluffy rose-gold contour brush resting beside it with a little powder dust. |
| `p-kiss.jpg` | A rose-gold bullet lipstick, uncapped and twisted up, mauve-pink shade, its dusty-rose case standing next to it; two more lipsticks in nude and berry lying in the background, slightly out of focus. |
| `p-lift.jpg` | A polished rose-gold eyelash curler with blush-pink silicone handles, standing next to its dusty-rose box (box with a small line-art logo, no readable text). |
| `p-rubor.jpg` | A round compact blush with a polished rose-gold case and mirror lid, open, showing a pressed warm rose-pink powder with the line-art woman logo embossed in the powder; a fluffy rose-gold blush brush resting beside it with a little pink powder dust on the marble. Its small dusty-rose box stands behind it, slightly out of focus (line-art logo only, no readable text). |

## 3. Kit Esenciales (gift box)

**File:** `box.jpg` · **Ratio:** 4:5 (≈1000×1250)

> An open dusty-rose gift box with a small rose-gold line-art logo on the lid, blush tissue paper inside, revealing all five LAMCED products nestled in it: the foundation bottle, eyeliner pen, round contour compact, lipstick and eyelash curler. A satin blush ribbon and a few dried pink rose petals around it. Top-down 45-degree angle, on an ivory linen surface.

## 4. Beauty tips (3 cards)

**Ratio:** 4:3 landscape (≈1600×1200) · **Where:** "Recomendaciones de nosotras para ti" cards. The card crops a little from every edge, so keep the action centered.
**Attach:** `references/model-main.jpg` (same woman in all three) and the matching product photo from `assets/img/` (`p-skin.jpg`, `p-lift.jpg`, `p-kiss.jpg`), and say: *"Use the attached woman as the model, same face. The product must look exactly like the attached product photo."*

| File | Prompt (add the BRAND STYLE block) |
|---|---|
| `tip-skin.jpg` | Beauty close-up, landscape 4:3. The attached model, with fresh dewy skin and soft natural makeup, blends liquid foundation over her cheekbone with a dense rose-gold foundation brush, working from the center of her face outward. A frosted glass foundation bottle with a rose-gold pump (the attached Skin bottle) stands in soft focus on a white marble vanity in the lower right. Three-quarter angle, eyes looking down toward a mirror out of frame, a slight smile. Warm window light from the left, plain blush pink background, shallow depth of field, real skin texture with visible pores, no heavy retouching. No text or lettering on anything. |
| `tip-lift.jpg` | Macro beauty close-up, landscape 4:3. One eye of the attached model, warm brown iris, a polished rose-gold eyelash curler with blush-pink silicone handles (the attached Lift curler) gently clamping her lashes at the base; her fingertips with nude manicure hold the handles at the bottom of the frame. Lashes long and lifted, a fine black winged eyeliner, soft brushed brows, glowing skin. Focus on the lashes and the curler pad, the rest softly out of focus. Warm diffused light, blush pink tones. The curler has no logo and no text. |
| `tip-kiss.jpg` | Beauty close-up, landscape 4:3. The lower half of the attached model's face: she applies a mauve-pink bullet lipstick in a polished rose-gold tube (the attached Kiss lipstick) to her full lips, mouth slightly open, lips half painted. In the lower left, her other hand rests near her chin showing three lipstick swatches on the back of her hand: nude, mauve and berry. Soft warm light, blush pink background, shallow depth of field, realistic lip texture. No text or lettering on the lipstick or anywhere. |

## 5. About us — "Six Women. One Beauty." (silhouettes)

**File:** `about-siluetas.jpg` (done) · **Ratio:** 4:5 portrait (≈1600×2000) · **Where:** "Nosotras" section. Faces should not be recognizable: the six founders are represented, not portrayed.

**Option A: backlit photo (recommended)**

> Editorial fashion photograph, portrait 4:5. Six women stand side by side in a loose, natural group, shown as dark silhouettes against a large softly glowing arch of warm light in a dusty-rose studio (#975854 walls, the arch glowing blush pink #D9AAA5 to ivory #FAF5F0 at its center). Strong backlight from inside the arch: their bodies and faces are in deep shadow with no visible facial features, only a thin warm rose-gold (#B98972) rim light tracing their outlines. Each woman has a clearly different silhouette: one with big voluminous curly hair, one with long straight hair past her shoulders, one with long box braids, one with a short pixie cut, one with a chin-length bob, one with a high bun. Different heights and body types, relaxed confident poses (one with a hand on her hip, two with arms linked, one turned slightly sideways), elegant flowing dresses and tailored blazers whose shapes read clearly in silhouette. Floor reflects the glow softly. Minimal, luxurious, empowering, cinematic. No text, no logos, no watermarks.

**Option B: illustration**

> Elegant minimalist editorial illustration, portrait 4:5. Six women shown as flat silhouettes standing close together, filled with solid tones from a dusty-rose palette (#975854, #B98972, #D9AAA5, #7e4642), each slightly different so they read as individuals, with a thin ivory gap between overlapping figures. No facial features. Each has a distinct hairstyle (voluminous curls, long straight hair, long braids, short pixie, chin-length bob, high bun) and a distinct pose and body type. Behind them, a fine-line rose-gold arch on a soft nude champagne (#E8D1BF) to ivory (#FAF5F0) background. Refined, fashion-magazine style, smooth vector look, generous empty space at the top. No text, no logos, no watermarks.

## 6. Instagram grid (4 posts)

**Ratio:** 1:1 (1080×1080) · **Files:** `social/quote.jpg`, `social/kiss.jpg`, `social/sculpt.jpg`, `social/tip.jpg` (currently generated brand cards; replace if you prefer photos)

| File | Prompt |
|---|---|
| `social/quote.jpg` | Flat lay on dusty-rose silk: the LAMCED lipstick, eyeliner and compact arranged diagonally with pink rose petals, generous empty space on the top half for a quote to be added later. |
| `social/kiss.jpg` | Four rose-gold bullet lipsticks standing in a row in shades nude, mauve, rose and berry, on a glossy blush surface with reflections; a pink rose behind them. |
| `social/sculpt.jpg` | Overhead shot of the open rose-gold contour compact on a nude background with a soft powder burst, a contour brush, and a hand reaching into frame. |
| `social/tip.jpg` | A woman's hand holding the rose-gold eyelash curler up next to her eye in a mirror reflection, soft morning light, bathroom vanity with roses. |

Video covers are frames taken from the videos themselves (`assets/img/posters/`), so they need no prompts.
