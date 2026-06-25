const fs = require('fs');

let html = fs.readFileSync('careers.html', 'utf8');

const replacement = `
<!-- PAGE CONTENT -->
<section class="careers-section fade-up" style="padding-top: 10rem; padding-bottom: 6rem;">
  <div class="container">
    <div class="section-header fade-up" style="text-align:center; margin-bottom: 64px;">
      <span class="eyebrow-tag">We're Hiring</span>
      <h1 class="text-gradient" style="margin-top: 1rem;">Join Our Team</h1>
      <p class="section-subtitle" style="color: #94a3b8; font-size: 1.1rem; max-width: 600px; margin: 1rem auto 0;">We're always looking for exceptional people who want to build something that matters.</p>
    </div>

    <div class="perks-row fade-up">
      <div class="perk-chip"><span>🌍</span> Remote-first</div>
      <div class="perk-chip"><span>📈</span> Equity options</div>
      <div class="perk-chip"><span>🏖️</span> Unlimited PTO</div>
      <div class="perk-chip"><span>💻</span> Home office budget</div>
      <div class="perk-chip"><span>🎓</span> Learning budget</div>
    </div>

    <div class="jobs-list">
      <div class="job-card lift-card fade-up">
        <div class="job-header">
          <div>
            <h3 class="job-title">Senior Frontend Engineer</h3>
            <div class="job-meta">
              <span class="job-dept">Engineering</span>
              <span class="job-dot">·</span>
              <span>React, Three.js, GSAP</span>
            </div>
          </div>
          <div class="job-badges">
            <span class="badge badge-remote">Remote</span>
            <a href="#" class="btn-apply">Apply Now →</a>
          </div>
        </div>
        <p class="job-desc">Build world-class animated web experiences for our clients. You'll own the frontend architecture on our flagship accounts and mentor junior engineers.</p>
      </div>

      <div class="job-card lift-card fade-up">
        <div class="job-header">
          <div>
            <h3 class="job-title">Digital Marketing Manager</h3>
            <div class="job-meta">
              <span class="job-dept">Growth</span>
              <span class="job-dot">·</span>
              <span>SEO, Paid Social, Strategy</span>
            </div>
          </div>
          <div class="job-badges">
            <span class="badge badge-hybrid">London / Remote</span>
            <a href="#" class="btn-apply">Apply Now →</a>
          </div>
        </div>
        <p class="job-desc">Lead multi-channel campaigns for our top-tier brand clients. You'll manage paid social, organic, and email with full ownership over performance.</p>
      </div>
    </div>

    <div class="no-fit-cta fade-up">
      <p>Don't see your role?</p>
      <a href="contact.html" class="btn-ghost">Send us your CV anyway →</a>
    </div>
  </div>
</section>
`;

html = html.replace(/<!-- PAGE CONTENT -->[\s\S]*?(?=<!-- Footer -->)/, replacement);

fs.writeFileSync('careers.html', html);
console.log('Updated careers.html successfully.');
