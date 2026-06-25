const fs = require('fs');
let css = fs.readFileSync('src/style.css', 'utf8');

const appends = `

/* SHIFT TOPBAR LOGO MORE LEFT */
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
}
`;

fs.writeFileSync('src/style.css', css + appends);
console.log('Topbar logo shifted left.');
