const fs = require('fs');
const path = require('path');

const dir = __dirname;

// ---- 1. CSS UPDATES (Tasks 2, 4, 5, 6, 8) ----
let css = fs.readFileSync('src/style.css', 'utf8');

// Fix 1: Remove ribbon-container CSS
css = css.replace(/\.ribbon-container \{[\s\S]*?\}/, '');

// Fix 2, 4, 6, 8, and appended CSS for 5, 7, 8
const cssAppends = `

/* ROUND 2 CSS FIXES */

/* Fix 2: Hero Headline Visibility Fallback */
.hero-title, .about-heading {
  background: linear-gradient(135deg, #ffffff 0%, #a0aec0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: #ffffff; /* Fallback */
}
.hero-title.fade-up, .hero-desc.fade-up {
  opacity: 1 !important; 
  transform: none !important;
}

/* Fix 4: Global Flexbox Footer & Fix 9: Nav Covers Footer */
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main, .page-content, section {
  flex: 1; /* This will push footer to bottom if body > 100vh */
}
/* Ensure the first section expands properly if needed */
body > section.section-py:first-of-type {
  flex: 1 0 auto;
}
footer {
  margin-top: auto;
  padding-bottom: 88px !important;
}

/* Fix 6: Center Services Subtitle */
.services-section .section-subtitle,
#features .section-subtitle,
[id*="service"] .section-subtitle,
.section-py .section-subtitle {
  text-align: center;
}

/* Fix 5: Bento Grid Correction */
.bento-grid {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  grid-template-rows: auto !important;
  gap: 16px !important;
  max-width: 1100px;
  margin: 0 auto;
}
.bento-card { 
  background: rgba(255,255,255,0.03); 
  border: 1px solid rgba(255,255,255,0.08); 
  border-radius: 20px; 
  padding: 28px; 
  transition: border-color 0.3s;
}
.bento-card:hover { border-color: rgba(0,194,255,0.25); }
.bento-large { grid-column: span 2 !important; }
.bento-wide { 
  grid-column: span 3 !important; 
  display: flex !important; 
  align-items: center; 
  gap: 24px; 
}
.bento-icon { font-size: 2rem; margin-bottom: 12px; line-height: 1; }
.bento-wide .bento-icon { margin-bottom: 0; flex-shrink: 0; }
.bento-card h3 { font-size: 1.05rem; font-weight: 600; color: #fff; margin: 0 0 8px; }
.bento-card p { font-size: 0.875rem; color: #94a3b8; line-height: 1.6; margin: 0; }

@media (max-width: 768px) {
  .bento-grid { grid-template-columns: 1fr !important; }
  .bento-large, .bento-wide { grid-column: span 1 !important; }
  .bento-wide { flex-direction: column !important; align-items: flex-start !important; }
}

/* Fix 7: Contact Page CSS */
.contact-section { padding: 100px 0; flex: 1 0 auto; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
.contact-heading { font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; line-height: 1.15; margin: 0 0 16px; color: #fff; letter-spacing: -0.02em; }
.contact-subtext { font-size: 1rem; color: #94a3b8; line-height: 1.6; margin: 0 0 36px; }
.contact-card-label { font-size: 12px; color: #64748b; margin-bottom: 3px; }
.contact-form-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 36px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-label { display: block; font-size: 12px; font-weight: 500; color: #94a3b8; margin-bottom: 8px; letter-spacing: 0.02em; }
.form-input { width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 11px 14px; color: #fff; font-size: 14px; font-family: inherit; outline: none; transition: border-color 0.2s; box-sizing: border-box; }
.form-input::placeholder { color: #475569; }
.form-input:focus { border-color: rgba(0,194,255,0.5); background: rgba(0,194,255,0.04); }
.form-select { appearance: none; -webkit-appearance: none; cursor: pointer; }
.form-select option { background: #0f1629; color: #fff; }
.form-textarea { resize: vertical; min-height: 110px; }
.btn-submit-contact { width: 100%; background: #00C2FF; color: #0a0e1a; font-weight: 700; font-size: 15px; padding: 14px; border: none; border-radius: 100px; cursor: pointer; margin-top: 4px; transition: opacity 0.2s, background 0.3s; font-family: inherit; letter-spacing: 0.01em; }
.btn-submit-contact:hover { opacity: 0.88; }

@media (max-width: 900px) {
  .contact-grid { grid-template-columns: 1fr; gap: 48px; }
  .form-row { grid-template-columns: 1fr; }
}

/* Fix 8: About Hero CSS */
.about-hero { padding: 120px 0 80px; flex: 1 0 auto; }
.about-hero-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.about-stats-row { display: flex; align-items: center; gap: 0; }
.about-stat { padding: 0 24px; text-align: center; }
.about-stat:first-child { padding-left: 0; }
.about-stat-number { font-size: 2rem; font-weight: 800; color: #fff; line-height: 1; }
.about-stat-label { font-size: 12px; color: #64748b; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.08em; }
.about-stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.1); flex-shrink: 0; }
.about-pill-stack { display: flex; flex-direction: column; gap: 12px; }
.about-pill { display: flex; align-items: center; gap: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 18px 20px; transition: border-color 0.2s, transform 0.2s; }
.about-pill:hover { border-color: rgba(0,194,255,0.3); transform: translateX(4px); }
.pill-icon { font-size: 1.5rem; flex-shrink: 0; width: 40px; text-align: center; }
.pill-title { font-size: 14px; font-weight: 600; color: #e2e8f0; margin-bottom: 3px; }
.pill-sub { font-size: 12px; color: #64748b; }

@media (max-width: 768px) {
  .about-hero-inner { grid-template-columns: 1fr; gap: 48px; }
  .about-stats-row { flex-wrap: wrap; gap: 16px; }
  .about-stat-divider { display: none; }
  .about-stat { padding: 0; }
}

`;

fs.writeFileSync('src/style.css', css + cssAppends);

// ---- 2. HTML UPDATES (Tasks 1, 3, 5, 7) ----
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Fix 1: Delete Yellow Ribbon
  content = content.replace(/<!-- Vertical Guide \/ Ribbon -->/g, '');
  content = content.replace(/<div class="ribbon-container">[\s\S]*?<\/div>/g, '');

  if (file === 'index.html') {
    // Fix 5: Bento Grid Structure
    const bentoRegex = /<div class="bento-grid">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/;
    const newBento = `<div class="bento-grid">
  <div class="bento-card bento-large"> <!-- spans 2 cols -->
    <div class="bento-icon">⚡</div>
    <h3>Engineered for Growth</h3>
    <p>Every campaign is backed by data, psychology, and competitive research — not guesswork.</p>
  </div>
  <div class="bento-card"> <!-- 1 col -->
    <div class="bento-icon">🎯</div>
    <h3>Full-Funnel Strategy</h3>
    <p>From first click to loyal customer.</p>
  </div>
  <div class="bento-card"> <!-- 1 col -->
    <div class="bento-icon">🔥</div>
    <h3>Speed to Market</h3>
    <p>Launch campaigns in days, not months.</p>
  </div>
  <div class="bento-card bento-wide"> <!-- spans 3 cols -->
    <div class="bento-icon">📈</div>
    <div>
      <h3>ROI-Obsessed</h3>
      <p>Every pound spent is tracked, optimised, and reported with full transparency.</p>
    </div>
  </div>
</div>
        </div>
    </section>`;
    content = content.replace(bentoRegex, newBento);
  }

  if (file === 'about.html') {
    // Fix 3 & 8: About Hero
    // The previous hero section has: <section class="story-section fade-up" style="margin-top: 4rem;"> or something similar
    // Actually, in about.html the user asked to replace "just the hero block (the part before 'OUR JOURNEY' tag)".
    // Let's find the content before <section class="story-section...
    const heroReplacement = `
<!-- PAGE CONTENT -->
<section class="about-hero">
  <div class="container">
    <div class="about-hero-inner">
      <!-- Left: Text -->
      <div class="about-hero-text">
        <span class="eyebrow-tag">About Zeonify</span>
        <h1 class="about-heading">We don't do<br><span style="color:#00C2FF;">average.</span></h1>
        <p class="about-subtext">Zeonify is a performance-first digital agency built for brands that refuse to blend in. We combine data, design, and relentless execution to turn ambitious ideas into market-dominating realities.</p>
        <div class="about-stats-row">
          <div class="about-stat">
            <div class="about-stat-number" data-target="100" data-suffix="+">100+</div>
            <div class="about-stat-label">Campaigns</div>
          </div>
          <div class="about-stat-divider"></div>
          <div class="about-stat">
            <div class="about-stat-number" data-target="50" data-suffix="+">50+</div>
            <div class="about-stat-label">Brands Served</div>
          </div>
          <div class="about-stat-divider"></div>
          <div class="about-stat">
            <div class="about-stat-number" data-target="5" data-suffix="+">5+</div>
            <div class="about-stat-label">Countries</div>
          </div>
          <div class="about-stat-divider"></div>
          <div class="about-stat">
            <div class="about-stat-number" data-target="3" data-suffix="+">3+</div>
            <div class="about-stat-label">Years</div>
          </div>
        </div>
      </div>
      <!-- Right: Feature pills -->
      <div class="about-hero-right">
        <div class="about-pill-stack">
          <div class="about-pill">
            <span class="pill-icon">⚡</span>
            <div>
              <div class="pill-title">Performance First</div>
              <div class="pill-sub">Every decision driven by ROI</div>
            </div>
          </div>
          <div class="about-pill">
            <span class="pill-icon">🎯</span>
            <div>
              <div class="pill-title">Full-Funnel Expertise</div>
              <div class="pill-sub">Awareness to conversion</div>
            </div>
          </div>
          <div class="about-pill">
            <span class="pill-icon">🌍</span>
            <div>
              <div class="pill-title">Global Reach</div>
              <div class="pill-sub">Operating across 5+ countries</div>
            </div>
          </div>
          <div class="about-pill">
            <span class="pill-icon">🔬</span>
            <div>
              <div class="pill-title">Data-Driven Always</div>
              <div class="pill-sub">No guesswork, only insights</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`;
    // We want to replace from <!-- PAGE CONTENT --> up to <!-- The Story Timeline -->
    const aboutHeroRegex = /<!-- PAGE CONTENT -->[\s\S]*?(?=<!-- The Story Timeline -->)/;
    if (aboutHeroRegex.test(content)) {
      content = content.replace(aboutHeroRegex, heroReplacement);
    } else {
      // If <!-- PAGE CONTENT --> doesn't exist, replace the navbar end to timeline
      content = content.replace(/<\/nav>[\s\S]*?(?=<!-- The Story Timeline -->)/, `</nav>\n${heroReplacement}`);
    }
  }

  if (file === 'contact.html') {
    // Fix 7: Contact Form Restore
    const contactReplacement = `
<!-- PAGE CONTENT -->
<section class="contact-section">
  <div class="container">
    <div class="contact-grid">

      <!-- LEFT COL: Info -->
      <div class="contact-info">
        <span class="eyebrow-tag">Get In Touch</span>
        <h1 class="contact-heading">Let's build something<br><span style="color:#00C2FF;">extraordinary.</span></h1>
        <p class="contact-subtext">Ready to scale? Fill out the form or reach out directly.</p>
        
        <div class="contact-cards">
          <a href="mailto:hello@zeonify.com" class="contact-card">
            <div class="contact-card-icon">✉️</div>
            <div>
              <div class="contact-card-label">Email Us</div>
              <div class="contact-card-value">hello@zeonify.com</div>
            </div>
          </a>
          <a href="https://wa.me/" target="_blank" class="contact-card">
            <div class="contact-card-icon">💬</div>
            <div>
              <div class="contact-card-label">WhatsApp</div>
              <div class="contact-card-value">Instant response · 9am–6pm</div>
            </div>
          </a>
          <div class="contact-card">
            <div class="contact-card-icon">📍</div>
            <div>
              <div class="contact-card-label">Visit Us</div>
              <div class="contact-card-value">Unit 80, 1 Emma Street, London E2 9FP</div>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT COL: Form -->
      <div class="contact-form-wrap">
        <div class="contact-form-card">
          <h2 style="font-size:1.25rem; font-weight:600; margin:0 0 24px; color:#fff;">Send us a message</h2>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Your Name *</label>
              <input type="text" class="form-input" placeholder="Alex Chen" />
            </div>
            <div class="form-group">
              <label class="form-label">Email Address *</label>
              <input type="email" class="form-input" placeholder="alex@company.com" />
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Company</label>
              <input type="text" class="form-input" placeholder="Acme Inc." />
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
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">What can we help with? *</label>
            <select class="form-input form-select">
              <option value="">Select a service...</option>
              <option>Brand Strategy</option>
              <option>Website Development</option>
              <option>SEO &amp; Performance</option>
              <option>Social Media Marketing</option>
              <option>Performance Marketing</option>
              <option>Content Creation</option>
              <option>Full Growth Package</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">Tell us about your project *</label>
            <textarea class="form-input form-textarea" rows="4" placeholder="Describe your goals, timeline, and anything else we should know..."></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">How did you hear about us?</label>
            <select class="form-input form-select">
              <option value="">Select...</option>
              <option>Google Search</option>
              <option>LinkedIn</option>
              <option>Referral</option>
              <option>Instagram</option>
              <option>Other</option>
            </select>
          </div>
          
          <button type="button" class="btn-submit-contact" onclick="this.textContent='Message Sent ✓'; this.style.background='#10b981'; setTimeout(()=>{this.textContent='Send Message →'; this.style.background='';},3000)">
            Send Message →
          </button>
        </div>
      </div>

    </div>
  </div>
</section>
`;
    content = content.replace(/<!-- PAGE CONTENT -->[\s\S]*?(?=<!-- Footer -->)/, contactReplacement);
  }

  fs.writeFileSync(path.join(dir, file), content);
  console.log('Updated HTML:', file);
}

// Ensure fade-up logic in main.js fires even if scroll doesn't happen immediately
let js = fs.readFileSync('src/main.js', 'utf8');
if(!js.includes('setTimeout')) {
    js += `\n// Fallback trigger for fade-ups\nsetTimeout(() => {\n  document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));\n}, 800);\n`;
    fs.writeFileSync('src/main.js', js);
}
console.log('Finished applying Round 2 fixes.');
