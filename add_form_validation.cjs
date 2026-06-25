const fs = require('fs');

let html = fs.readFileSync('contact.html', 'utf8');

// 1. Convert wrapper div to form
html = html.replace('<div class="contact-form-card">', '<form class="contact-form-card" id="contactForm">');
// Since the wrapper div ends right after the button, we can replace the button and the closing div in one go.

const buttonRegex = /<button type="button" class="btn-submit-contact" onclick=".*?">[\s\S]*?<\/button>\s*<\/div>/;
const newButtonAndClose = `<button type="submit" class="btn-submit-contact" id="submitBtn">
            Send Message →
          </button>
        </form>`;
html = html.replace(buttonRegex, newButtonAndClose);

// 2. Add required attributes
html = html.replace('<input type="text" class="form-input" placeholder="Alex Chen" />', '<input type="text" class="form-input" placeholder="Alex Chen" required />');
html = html.replace('<input type="email" class="form-input" placeholder="alex@company.com" />', '<input type="email" class="form-input" placeholder="alex@company.com" required />');

html = html.replace('<label class="form-label">What can we help with? *</label>\n            <select class="form-input form-select">', '<label class="form-label">What can we help with? *</label>\n            <select class="form-input form-select" required>');

html = html.replace('<textarea class="form-input form-textarea" rows="4" placeholder="Describe your goals, timeline, and anything else we should know..."></textarea>', '<textarea class="form-input form-textarea" rows="4" placeholder="Describe your goals, timeline, and anything else we should know..." required></textarea>');

// 3. Inject script
const scriptInjection = `
<script>
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      btn.textContent = 'Message Sent ✓';
      btn.style.background = '#10b981';
      
      setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
        e.target.reset();
      }, 3000);
    });
  }
</script>
</body>`;

html = html.replace('</body>', scriptInjection);

fs.writeFileSync('contact.html', html);
console.log('Form validation added to contact.html');
