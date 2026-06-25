const fs = require('fs');
let css = fs.readFileSync('src/style.css', 'utf8');

const targetCSS = `/* SHIFT TOPBAR LOGO MORE LEFT */
.topbar .container {
  max-width: 100% !important;
  padding-left: 32px !important;
  padding-right: 32px !important;
}

@media (min-width: 1600px) {
  .topbar .container {
    padding-left: 64px !important;
    padding-right: 64px !important;
  }
}`;

const replacementCSS = `/* SHIFT TOPBAR LOGO MORE LEFT */
.topbar .container {
  max-width: 1440px !important;
  padding-left: 48px !important;
  padding-right: 48px !important;
}

@media (min-width: 1600px) {
  .topbar .container {
    padding-left: 80px !important;
    padding-right: 80px !important;
  }
}`;

if (css.includes(targetCSS)) {
  css = css.replace(targetCSS, replacementCSS);
  fs.writeFileSync('src/style.css', css);
  console.log('Topbar spacing adjusted.');
} else {
  console.log('Could not find target CSS to replace.');
}
