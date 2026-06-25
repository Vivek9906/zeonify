const fs = require('fs');

let html = fs.readFileSync('about.html', 'utf8');

// Replace Mission & Vision with Timeline
const timelineReplacement = `
    <!-- The Story Timeline -->
    <section class="story-section fade-up" style="margin-top: 4rem;">
      <div class="container">
        <div class="story-header">
          <span class="eyebrow-tag">Our Journey</span>
          <h2 class="text-3xl md:text-5xl font-bold mb-4 text-gradient">Built Different.<br>By Design.</h2>
          <p class="section-subtitle text-gray-400">Zeonify wasn't founded to be just another agency. It was built to challenge how brands grow in the digital age.</p>
        </div>
        <div class="timeline">
          <div class="timeline-item lift-card fade-up">
            <div class="timeline-year">2021</div>
            <div class="timeline-content">
              <h3>The Spark</h3>
              <p>Founded in London with a simple belief: great brands deserve strategies as bold as their ambitions.</p>
            </div>
          </div>
          <div class="timeline-item lift-card fade-up">
            <div class="timeline-year">2022</div>
            <div class="timeline-content">
              <h3>First 50 Brands</h3>
              <p>Scaled to 50+ brand partnerships across 5 countries. Performance marketing and web development became our core pillars.</p>
            </div>
          </div>
          <div class="timeline-item lift-card fade-up">
            <div class="timeline-year">2023</div>
            <div class="timeline-content">
              <h3>Going Global</h3>
              <p>Expanded operations to the US and UAE, tripling revenue and launching our proprietary growth framework.</p>
            </div>
          </div>
          <div class="timeline-item lift-card fade-up">
            <div class="timeline-year">Now</div>
            <div class="timeline-content">
              <h3>The New Standard</h3>
              <p>100+ campaigns executed. We're not slowing down. We're just getting started.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
`;

html = html.replace(/<div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-16 relative">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, timelineReplacement);

// Add values strip just above the footer
const valuesStrip = `
    <!-- Values Strip -->
    <section class="values-strip fade-up">
      <div class="container">
        <div class="values-grid">
          <div class="value-item lift-card">
            <span class="value-icon">🎯</span>
            <span class="value-label">Results First</span>
          </div>
          <div class="value-item lift-card">
            <span class="value-icon">🔬</span>
            <span class="value-label">Data Driven</span>
          </div>
          <div class="value-item lift-card">
            <span class="value-icon">⚡</span>
            <span class="value-label">Move Fast</span>
          </div>
          <div class="value-item lift-card">
            <span class="value-icon">🌍</span>
            <span class="value-label">Global Reach</span>
          </div>
          <div class="value-item lift-card">
            <span class="value-icon">🤝</span>
            <span class="value-label">Long-term Thinking</span>
          </div>
        </div>
      </div>
    </section>
`;

html = html.replace('<!-- Footer -->', valuesStrip + '\n    <!-- Footer -->');

fs.writeFileSync('about.html', html);
console.log('Updated about.html successfully.');
