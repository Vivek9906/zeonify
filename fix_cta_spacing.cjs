const fs = require('fs');
let css = fs.readFileSync('src/style.css', 'utf8');

const appends = `

/* CTA SPACING FIXES */
.service-cta-card h3 {
  margin-bottom: 12px !important;
  margin-top: 12px !important;
}
.service-cta-card p {
  margin-bottom: 24px !important;
}
.service-cta-card {
  padding: 40px 32px !important;
}
`;

fs.writeFileSync('src/style.css', css + appends);
console.log('CTA Spacing fixed.');
