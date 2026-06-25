const fs = require('fs');

// 1. Fix CSS
let css = fs.readFileSync('src/style.css', 'utf8');
const cssAppends = `
/* BENTO GRID 2-COLUMN SPAN FIX */
.bento-wide {
  grid-column: span 2 !important;
}

/* TOPBAR LOGO IMAGE SCALING */
.brand-logo img {
  height: 3.5rem !important; /* increased a little */
  width: auto !important;
}
`;
fs.writeFileSync('src/style.css', css + cssAppends);

// 2. Fix HTML (adding Zeonify Global)
let html = fs.readFileSync('index.html', 'utf8');

const targetLogo = `<a href="index.html" class="brand-logo">
            <img src="/Your_paragraph_text__1_-removebg-preview.png" alt="Zeonify Logo">
        </a>`;

const newLogo = `<a href="index.html" class="brand-logo" style="display: flex; align-items: center; gap: 8px;">
            <img src="/Your_paragraph_text__1_-removebg-preview.png" alt="Zeonify Logo">
            <span style="font-weight: 700; font-size: 1.5rem; color: #fff; letter-spacing: -0.02em;">Zeonify Global</span>
        </a>`;

if (html.includes(targetLogo)) {
  html = html.replace(targetLogo, newLogo);
  fs.writeFileSync('index.html', html);
  console.log('Successfully updated logo and bento grid.');
} else {
  console.log('Target logo HTML not found.');
}
