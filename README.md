# LUMINA — Premium Interactive Image Gallery

A cinematic, responsive editorial photography gallery built with semantic **HTML5**, modern **CSS3**, and modular **Vanilla JavaScript** for **CodeAlpha Frontend Development Internship — Task 1**.

---

## Project Overview

**LUMINA** is designed as a refined digital photography exhibition platform. Featuring a dark charcoal palette, editorial serif-and-sans typography, smooth micro-interactions, and a masonry-style layout, it allows visitors to browse 24 curated photographs across five visual disciplines, search in real time, save personal favorites to `localStorage`, and inspect images in a full-screen keyboard-accessible lightbox.

---

## Features

- **Editorial Dark UI**: Deep charcoal background (`#0a0a0c`), high-contrast white typography, muted secondary text, and warm champagne accents (`#d6b98c`).
- **Sticky Responsive Navigation**: Includes the LUMINA logo, smooth-scrolling section links (`Home`, `Gallery`, `Collections`, `About`), an expandable header search bar, and a mobile navigation drawer.
- **Cinematic Hero Section**: Full-bleed atmospheric backdrop with subtle zoom motion, entrance animations, and direct call-to-action scrolling to the gallery.
- **Masonry Photography Grid**: 24 curated high-resolution photographs across **Nature**, **Architecture**, **Travel**, **Animals**, and **Abstract**, with smooth hover zoom, category pills, and fallback handling (`assets/images/fallback.svg`) for broken images.
- **Instant Category Filtering**: Filter by `All`, `Nature`, `Architecture`, `Travel`, `Animals`, `Abstract`, or `Favorites` without page reloads. Clicking any collection card also filters and scrolls to the gallery.
- **Real-Time Search**: Search photographs by title, category, location, or keywords from either the header or gallery search bar, complete with a friendly empty state and reset button.
- **Full-Screen Lightbox**:
  - High-resolution image preview with title, category, location, and index counter.
  - Previous / Next navigation scoped to the currently filtered gallery results.
  - Keyboard support: `ArrowLeft` (Previous), `ArrowRight` (Next), `Escape` (Close).
  - Click outside the image or on the close button to dismiss.
- **Persistent Favorites (`localStorage`)**: Toggle the heart icon on any card or inside the lightbox; favorites are saved in `localStorage` and persist across page reloads.
- **Fully Responsive**: Adapts seamlessly across desktop (3-column masonry), tablet (2-column masonry), and mobile (1-column masonry with touch-friendly overlays).

---

## Technologies Used

- **HTML5** — Semantic landmarks, accessible ARIA attributes, and responsive viewport configuration.
- **CSS3** — Custom properties, CSS Grid, CSS Columns masonry, backdrop blur, keyframe animations, and responsive media queries.
- **Vanilla JavaScript (ES6+)** — Modular state management, DOM rendering, event delegation, keyboard accessibility, and `localStorage` persistence.
- **Google Fonts** — *Cormorant Garamond* & *Inter*.

---

## Screenshots

| Desktop Homepage | Desktop Gallery & Filters |
| :---: | :---: |
| ![Desktop Homepage](screenshots/desktop-homepage.png) | ![Desktop Gallery Filters](screenshots/desktop-gallery-filters.png) |

| Full-Screen Lightbox | Mobile Gallery | Mobile Navigation |
| :---: | :---: | :---: |
| ![Lightbox Open](screenshots/lightbox-open.png) | ![Mobile Gallery](screenshots/mobile-gallery.png) | ![Mobile Navigation](screenshots/mobile-navigation.png) |

---

## Installation & How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/CodeAlpha_ImageGallery.git
   cd CodeAlpha_ImageGallery
   ```

2. **Run locally**
   You can open `index.html` directly in your browser, or serve it with a lightweight local server:

   - **Using VS Code Live Server**: Right-click `index.html` and select **Open with Live Server**.
   - **Using Python**:
     ```bash
     python -m http.server 8080
     ```
     Then open `http://localhost:8080` in your browser.
   - **Using Node.js (`serve`)**:
     ```bash
     npx serve .
     ```

---

## Project Structure

```text
CodeAlpha_ImageGallery/
├── index.html              # Semantic HTML5 entry point
├── css/
│   └── style.css           # Dark editorial styling, masonry & lightbox CSS
├── js/
│   └── script.js           # Dataset, filtering, search, favorites & lightbox logic
├── assets/
│   └── images/
│       └── fallback.svg    # Local SVG fallback for failed image loads
├── README.md               # Project documentation
└── .gitignore              # Git ignore rules
```

---

## CodeAlpha Internship Task Information

- **Organization**: CodeAlpha
- **Track**: Frontend Development Internship
- **Task**: Task 1 — Image Gallery
- **Requirements Covered**: Responsive image grid, category filters, hover effects, full-screen lightbox with next/previous & keyboard navigation, search functionality, and persistent favorites.

