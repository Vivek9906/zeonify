const fs = require('fs');

// 1. Update contact.html to add phone number
let contactHtml = fs.readFileSync('contact.html', 'utf8');
const phoneInput = `
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="tel" class="form-input" placeholder="+44 20 7123 1234" />
            </div>
            <div class="form-group">
              <label class="form-label">Company</label>
              <input type="text" class="form-input" placeholder="Acme Inc." />
            </div>
          </div>
`;
// Replace the single "Company / Budget Range" row or insert before it.
// Wait, the current form has:
// Row 1: Name, Email
// Row 2: Company, Budget Range
contactHtml = contactHtml.replace(
  /<div class="form-row">\s*<div class="form-group">\s*<label class="form-label">Company<\/label>[\s\S]*?<\/div>\s*<\/div>/,
  (match) => {
    return `          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="tel" class="form-input" placeholder="+44 20 7123 1234" />
            </div>
            <div class="form-group">
              <label class="form-label">Company</label>
              <input type="text" class="form-input" placeholder="Acme Inc." />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Budget Range</label>
            <select class="form-input form-select">
              <option value="">Select range...</option>
              <option>Under £1,000</option>
              <option>£1,000 – £5,000</option>
              <option>£5,000 – £15,000</option>
              <option>£15,000 – £50,000</option>
              <option>£50,000+</option>
            </select>
          </div>`
  }
);
fs.writeFileSync('contact.html', contactHtml);

// 2. Update style.css
let css = fs.readFileSync('src/style.css', 'utf8');

const cssAppends = `

/* ADDITIONAL ALIGNMENT FIXES */
.section-subtitle {
  margin-left: auto;
  margin-right: auto;
}

.bento-wide {
  align-items: flex-start !important;
}

.testimonial-card {
  padding-top: 48px !important;
}
.quote-icon {
  top: 10px !important;
  left: 20px !important;
  font-size: 5rem !important;
  opacity: 0.1 !important;
  z-index: 0;
}
.testimonial-card > * {
  position: relative;
  z-index: 1;
}

.about-heading {
  margin-top: 0 !important;
}
.about-subtext {
  max-width: 100% !important;
}
`;

fs.writeFileSync('src/style.css', css + cssAppends);

console.log('Alignment fixes and phone number added.');
