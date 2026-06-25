const fs = require('fs');
let css = fs.readFileSync('src/style.css', 'utf8');

const appends = `

/* ABOUT PAGE SPACING FIXES */
.about-hero-text .eyebrow-tag {
  margin-left: -16px;
  margin-bottom: 12px;
}

.about-heading {
  margin-bottom: 24px;
}

.about-subtext {
  margin-bottom: 40px;
}

.about-stat:first-child {
  text-align: left !important;
}
.about-stat:first-child .about-stat-number,
.about-stat:first-child .about-stat-label {
  text-align: left !important;
}

/* Ensure the divider matches the left alignment by pushing next item */
.about-stat:nth-child(3) {
  padding-left: 24px;
}
`;

fs.writeFileSync('src/style.css', css + appends);
console.log('About spacing fixed.');
