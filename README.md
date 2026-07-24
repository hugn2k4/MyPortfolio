# Le Cong Hung — Portfolio

Full-stack developer portfolio with production case studies for **Siupo Platform** and **Siupo Restaurant**.

Live: https://hugn2k4.github.io/MyPortfolio/

## Highlights

- Recruiter snapshot + bilingual EN/VI
- Featured projects with dedicated case study pages for Siupo products
- Dark/light theme sync across index and case studies
- Contact form via Formsubmit (mailto fallback)
- GSAP ScrollTrigger motion (respects reduced motion)

## Structure

```
MyPortfolio/
├── index.html
├── style.css
├── script.js
├── projects/
│   ├── siupo-platform.html
│   ├── siupo-restaurant.html
│   ├── case-study.css
│   └── case-study.js
├── assets/          # CV PDF
├── images/
│   ├── about-me/
│   └── projects/    # covers + gallery screenshots
└── icons/
```

## Local preview

```bash
npx serve -l 5173 .
```

Open http://localhost:5173

## Case study video

Auto-generated demo reels (WebM):

- `images/projects/siupo-platform-demo.webm`
- `images/projects/siupo-restaurant-demo.webm`

Re-record:

```bash
npm install playwright
npx playwright install chromium ffmpeg
node scripts/record-demos.mjs
```

## Contact form

Formsubmit sends to `hungcl.dev@gmail.com`. On first use, confirm the activation email from Formsubmit.
