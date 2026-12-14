# Project Specification: Christmas Gift Website

## 1. Overview
A personal, Christmas-themed static web app built as a digital holiday gift. The site guides the recipient through 6 views: a homepage, a photo wall, a moodboard showcase, an interactive "How Well Do I Know You?" quiz form, a personal letter, and a final view linking to a Spotify playlist.

## 2. Tech Stack & Strict Build Constraints
* **Architecture:** **Single standalone `index.html` file** using **Tailwind CSS via CDN** (`<script src="https://tailwindcss.com"></script>`) and **vanilla JavaScript** (client-side view switching via JS so transitions are instant).
* **Zero Build Tools:** Do **NOT** create `package.json`, `node_modules`, React/Vite projects, or run terminal/PowerShell commands. Everything must live inside `index.html` with local assets in `/images/`.
* **Color Palette & Aesthetic:** Dreamy, cozy, and moody-pastel scrapbook style.
  * **Grounding / Primary Background:** Soft charcoal-black (`#14171A`) with slightly lighter elevated card surfaces (`#1D2227`) so content stands out cleanly without harsh pure-black glare.
  * **Primary Accent (Pastel Sky Blue):** Soft sky blue (`#A8D5E5`) for primary buttons, active states, and highlights.
  * **Secondary Accent (Pastel Sage/Mint Green):** Soft pastel green (`#B4DEC8`) for secondary buttons, tags, and interactive hover states.
  * **Metallic Accents & Borders (Silver):** Cool silver (`#C8D0D8`) for thin card borders, dividers, subtle metallic shimmer/glow effects, and Polaroid/frame trim.
  * **Text Colors:** Crisp off-white/silver-white (`#F0F4F8`) for primary text on dark backgrounds, muted cool gray (`#9AA6B2`) for subtitles, and dark charcoal (`#14171A`) for text inside light stationery/Polaroid cards.
* **Typography:** Google Fonts imported via `<link>` in `<head>`—warm serif or handwritten-style font for headings and the letter (e.g., *Playfair Display* or *Caveat*) paired with a clean sans-serif font for UI and forms (e.g., *Inter* or *DM Sans*).
* **Responsiveness:** Mobile-first design so it looks clean when opened from a phone link.
* **Developer Note on Assets:** Keep all text, images, questions, and links stored in clearly labeled placeholder constants at the top of the `<script>` tag so the creator can easily fill them in later.

## 3. Navigation & Flow (6 Views Total)
* Include a subtle top navigation bar (with a mobile menu) styled in soft black with silver borders to jump between any of the 6 views.
* Include a sequential **"Next →"** button at the bottom of each view styled in pastel sky blue (`#A8D5E5`) or pastel green (`#B4DEC8`) with dark charcoal text.

---

### View 1: Homepage
* **Hero Section:**
  * Editable `HERO_TITLE` constant (placeholder: `"[Insert Greeting / Title]"`).
  * Editable `HERO_SUBTITLE` constant (placeholder: `"[Insert Welcome Subtext]"`).
* **Interactive Touch:** Light, subtle falling snow/sparkle animation in silver and pastel sky blue against the soft black background.
* **Primary CTA Button:** Editable `START_BUTTON_TEXT` (placeholder: `"[Start Button Text] →"`, navigates to View 2).

### View 2: Photo Wall
* **Header:** Editable `GALLERY_TITLE` and `GALLERY_SUBTITLE` placeholders.
* **Layout:** Responsive Polaroid-style masonry or grid gallery.
* **Photo Slots (Placeholders):**
  * Create a centralized `PHOTOS` array with 8–10 placeholder slots (`images/photo-1.jpg`, `images/photo-2.jpg`, etc.) and placeholder caption strings (`"[Photo Caption 1]"`).
  * Style each item as a Polaroid card with silver-tinted borders, soft drop shadows against the dark background, and slight alternating tilt angles (`-2deg` to `2deg`).
* **Interaction:** Clicking any photo enlarges it in a clean lightbox modal.
* **Next Step CTA:** Navigates to View 3.

### View 3: Moodboard
* **Header:** Editable `MOODBOARD_TITLE` and `MOODBOARD_SUBTITLE` placeholders.
* **Placeholder Box:**
  * Render a framed art-print container with a silver-trimmed dashed placeholder box (`aspect-[4/5]` or `aspect-square`, max-width `600px`, centered) labeled `"[Moodboard Image Placeholder: images/moodboard.png]"` that cleanly displays the image once added.
  * Include a "Tap to Fullscreen" lightbox toggle so the user can zoom in on mobile.
* **Next Step CTA:** Navigates to View 4.

### View 4: Fun Facts Quiz
* **Header:** Editable `QUIZ_TITLE` and `QUIZ_SUBTITLE` placeholders.
* **Interactive Form:**
  * Store items in an easily editable `FUN_FACTS` array at the top of the script with 6 placeholder strings (`"[Fun Fact Statement 1]"`, `"[Fun Fact Statement 2]"`, etc.).
  * Each card uses the elevated soft-black card surface (`#1D2227`) with a thin silver border (`#C8D0D8`) and two toggle buttons: **"Right ✅"** (highlights in pastel green `#B4DEC8`) and **"Wrong ❌"** (highlights in pastel sky blue `#A8D5E5` or muted silver).
  * Include an optional text input at the bottom with placeholder text (`"[Optional Note Input Placeholder]"`).
* **Submission & Results State:**
  * Clicking **"Submit"** calculates the score (e.g., `"[X] / [Total] Right"`) and displays an editable `RESULT_MESSAGE` placeholder.
  * **Zero-Backend Result Sharing:** Include a **"Copy Results 📋"** button that copies a formatted summary of the score, which items were marked right/wrong, and any written note directly to the clipboard with a *"Copied!"* confirmation.
* **Next Step CTA:** Navigates to View 5.

### View 5: The Letter
* **Header:** Editable `LETTER_TITLE` placeholder.
* **Layout:** Centered stationery-style card with a silver border and subtle pastel blue/green accents resembling an unfolded card against the soft black backdrop.
* **Placeholder Content:**
  * Define an easily editable `LETTER_CONTENT` constant (supporting multi-paragraph formatting and line breaks) pre-filled with `"[Write your letter here...]"` and a `LETTER_SIGN_OFF` placeholder (`"[Sign-off]"`).
* **Next Step CTA:** Navigates to View 6.

### View 6: Spotify Playlist
* **Header:** Editable `PLAYLIST_TITLE` and `PLAYLIST_NOTE` placeholders.
* **Configurable Link:** Define a constant `SPOTIFY_PLAYLIST_URL = "[PASTE_SPOTIFY_LINK_HERE]"` at the top of the script.
* **Visual Preview:** Stylized silver-ringed vinyl record or square playlist cover art placeholder (`"[Playlist Cover Placeholder]"`).
* **Primary CTA Button:** Prominent button styled in pastel green (`#B4DEC8`) or Spotify green (`#1DB954`) with an inline SVG Spotify icon (`"[Playlist Button Text] ↗"`) that opens `SPOTIFY_PLAYLIST_URL` in a new tab (`target="_blank"`).

---

## 4. Setup Checklist After Generation
1. Fill in the text placeholders (`HERO_TITLE`, `LETTER_CONTENT`, `FUN_FACTS`, page titles, etc.) at the top of `index.html`.
2. Add photos to `images/` (`photo-1.jpg`, etc.) and update captions in `PHOTOS`.
3. Add the moodboard image to `images/moodboard.png`.
4. Paste the Spotify playlist URL into `SPOTIFY_PLAYLIST_URL`.
