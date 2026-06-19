# Bloem Bakery — Portfolio of Evidence
A premium, highly responsive frontend web application engineered strictly to fulfill the WEDE5020 module assessment criteria.

---

## 📋 Project Overview
Bloem Bakery is a structural, multi-page frontend platform engineered for a luxury artisanal bakery based in Bloemfontein. The project enforces maximum code hygiene, zero inline styling, absolute separation of concerns, and native alignment mapping.

## 📂 System Directory Layout
Ensure the root workspace folder matches this mapping exactly before packaging for evaluation:

📂 bloem-bakery/
│
├── 📂 images/             # Localized visual content folder asset matrix (JPG)
├── 📄 index.html          # Dynamic application landing page 
├── 📄 about.html          # Narrative branding & corporate mission profiling
├── 📄 products.html       # Grid-aligned multi-device product catalog matrix
├── 📄 enquiry.html        # Fully linked accessible order configuration form
├── 📄 contact.html        # Direct customer contact interfaces & timelines
└── 📄 style.css           # Central stylesheet styling rules engine

---

## 🏆 Key Academic Rubric Compliances

### 1. Advanced Semantic Layout Architecture
Avoided structural anti-patterns like "div soup." Every document maps clean semantic blocks targeting engine scannability metrics:
* `<header>` and `<nav>` components partition administrative paths cleanly across views.
* `<main>` isolates localized, non-repeating data matrices per interface.
* `<section>` and `<article>` combinations establish independent data hierarchies (e.g., matching multi-columns grid components).
* `<footer>` standardizes student institutional verification strings.

### 2. Full Separation of Concerns
Zero inline styling rules exist within any DOM page. Layout grid properties, color tokens, typographical scales, focus state indications, and cross-device display conditions are driven entirely by the central stylesheet engine (`style.css`).

### 3. Accessible Component Paradigms
* Form intake elements inside `enquiry.html` are explicitly mapped via matching native string targets (`for` and `id` parameters).
* Select menus deploy mandatory baseline verification properties blocking invalid form submissions safely.
* Visual assets run descriptive fallback strings (`alt` markup arrays) to support accessibility tools.

### 4. Responsive Viewport Adaptations
Through the implementation of CSS Grid auto-fitting logic (`repeat(auto-fit, minmax(300px, 1fr))`) and discrete screen breakpoint configurations (`@media (max-width: 768px)`), the structural framework automatically adapts typography, layouts, and image cards across mobile and desktop interfaces uniformly.