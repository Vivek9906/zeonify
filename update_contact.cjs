const fs = require('fs');

let html = fs.readFileSync('contact.html', 'utf8');

const replacement = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10" style="padding-top: 8rem; min-height: 80vh;">
  <div class="container">
    <div class="contact-grid">
      
      <!-- Left Column: Info -->
      <div class="fade-up">
        <span class="eyebrow-tag">Contact Us</span>
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-gradient">Let's start the conversation.</h1>
        <p class="text-gray-400 mb-8" style="font-size: 1.1rem; line-height: 1.6;">Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.</p>
        
        <div class="contact-cards">
          <a href="mailto:hello@zeonify.com" class="contact-card lift-card">
            <div class="contact-card-icon">✉️</div>
            <div>
              <div class="contact-card-title">Email Us</div>
              <div class="contact-card-value">hello@zeonify.com</div>
            </div>
          </a>
          
          <a href="tel:+442012345678" class="contact-card lift-card">
            <div class="contact-card-icon">📞</div>
            <div>
              <div class="contact-card-title">Call Us</div>
              <div class="contact-card-value">+44 20 1234 5678</div>
            </div>
          </a>
          
          <div class="contact-card lift-card" style="cursor: default;">
            <div class="contact-card-icon">📍</div>
            <div>
              <div class="contact-card-title">Visit Us</div>
              <div class="contact-card-value" style="color:#d1d5db; font-weight:400; line-height:1.4; margin-top:4px;">124 City Road<br>London, EC1V 2NX<br>United Kingdom</div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right Column: Form -->
      <div class="contact-form-wrap fade-up" style="transition-delay: 0.1s;">
        <div class="contact-form glow-hover">
          <h3 class="text-xl font-bold mb-6 text-white">Send us a message</h3>
          <form action="#" method="POST">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div class="form-group">
                <label for="first-name">First name</label>
                <input type="text" id="first-name" required>
              </div>
              <div class="form-group">
                <label for="last-name">Last name</label>
                <input type="text" id="last-name" required>
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">Work email</label>
              <input type="email" id="email" required>
            </div>
            
            <div class="form-group">
              <label for="phone">Phone number</label>
              <input type="tel" id="phone">
            </div>
            
            <div class="form-group">
              <label for="service">How can we help?</label>
              <select id="service">
                <option value="">Select a service...</option>
                <option value="brand">Brand Strategy</option>
                <option value="web">Web Development</option>
                <option value="seo">SEO & Performance</option>
                <option value="social">Social Media</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" rows="4" required></textarea>
            </div>
            
            <button type="submit" class="btn-primary" style="width: 100%; border: none; cursor: pointer; border-radius: 12px;">Send Message</button>
          </form>
        </div>
      </div>
      
    </div>
  </div>
</section>
`;

html = html.replace(/<!-- PAGE CONTENT -->[\s\S]*?(?=<!-- Footer -->)/, replacement);

fs.writeFileSync('contact.html', html);
console.log('Updated contact.html successfully.');
