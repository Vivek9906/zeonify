const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Hero Updates
html = html.replace('<section id="hero" class="hero-section">', '<section id="hero" class="hero-section" style="background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,194,255,0.15), transparent); background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 64px 64px;">');

html = html.replace('<h1 class="hero-title">', '<h1 class="hero-title fade-up">');
html = html.replace('<p class="hero-desc">', '<p class="hero-desc fade-up" style="transition-delay: 0.1s;">');

html = html.replace('<a href="contact.html" class="btn-primary">', '<a href="contact.html" class="btn-primary" style="animation: shimmer 3s infinite linear; background: linear-gradient(90deg, #00C2FF, #0EA5E9, #00C2FF); background-size: 200% 100%;">');

// 2. Trust Indicators to Text Marquee & Stats update
const brandsStatsReplacement = `
    <!-- Trust Indicators -->
    <section class="brands-section fade-up">
        <p class="brands-label">TRUSTED BY AMBITIOUS BRANDS</p>
        <div class="marquee-wrapper">
            <div class="marquee-track-text">
                <!-- Set 1 -->
                <span class="brand-badge">NovaTech</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Vertex Labs</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Orbit Media</span><span class="brand-divider">✦</span>
                <span class="brand-badge">PeakFlow</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Axiom Group</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Luma Digital</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Crestline</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Solaris Co.</span><span class="brand-divider">✦</span>
                <!-- Set 2 -->
                <span class="brand-badge">NovaTech</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Vertex Labs</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Orbit Media</span><span class="brand-divider">✦</span>
                <span class="brand-badge">PeakFlow</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Axiom Group</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Luma Digital</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Crestline</span><span class="brand-divider">✦</span>
                <span class="brand-badge">Solaris Co.</span><span class="brand-divider">✦</span>
            </div>
        </div>

        <div class="container text-center" style="margin-top: 4rem;">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center fade-up">
                <div class="stat-card">
                    <div class="stat-number" data-target="100" data-suffix="+">0</div>
                    <div class="text-gray-400" style="margin-top: 8px;">Campaigns Executed</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number" data-target="5" data-suffix="+">0</div>
                    <div class="text-gray-400" style="margin-top: 8px;">Countries Present</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number" data-target="3" data-suffix="+">0</div>
                    <div class="text-gray-400" style="margin-top: 8px;">Years Experience</div>
                </div>
            </div>
        </div>
    </section>
`;

html = html.replace(/<!-- Trust Indicators -->[\s\S]*?(?=<!-- Testimonials -->)/, brandsStatsReplacement + '\n    ');

// 3. Testimonials
const testimonialsReplacement = `
    <!-- Testimonials -->
    <section class="section-py relative z-10 fade-up" style="overflow: hidden; padding-bottom: 2rem;">
        <div class="container text-center" style="margin-bottom: 3rem;">
            <h2 class="hero-title text-gradient" style="font-size: 3rem;">Loved by builders</h2>
        </div>
        <div class="flex gap-6 marquee-content" style="padding-left: 1rem;">
            <!-- Review Card 1 -->
            <div class="testimonial-card lift-card" style="min-width: 350px;">
                <div class="quote-icon">"</div>
                <div class="stars">★★★★★</div>
                <div class="flex items-center gap-4" style="margin-bottom: 1.5rem; position: relative; z-index: 2;">
                    <div class="avatar-initials" style="background: linear-gradient(135deg, #667eea, #764ba2);">AC</div>
                    <div>
                        <h4 class="font-bold">Alex Chen</h4>
                        <p class="text-gray-400 text-sm">CTO at Vertex</p>
                    </div>
                </div>
                <p class="text-gray-400 relative z-2">"The best workflow automation tool we've ever used. It transformed how our engineering team operates."</p>
            </div>
            <!-- Review Card 2 -->
            <div class="testimonial-card lift-card" style="min-width: 350px;">
                <div class="quote-icon">"</div>
                <div class="stars">★★★★★</div>
                <div class="flex items-center gap-4" style="margin-bottom: 1.5rem; position: relative; z-index: 2;">
                    <div class="avatar-initials" style="background: linear-gradient(135deg, #f093fb, #f5576c);">SJ</div>
                    <div>
                        <h4 class="font-bold">Sarah Jones</h4>
                        <p class="text-gray-400 text-sm">Product Lead</p>
                    </div>
                </div>
                <p class="text-gray-400 relative z-2">"Incredible UI. It feels so premium and the performance is unmatched. Highly recommended."</p>
            </div>
            <!-- Review Card 3 -->
            <div class="testimonial-card lift-card" style="min-width: 350px;">
                <div class="quote-icon">"</div>
                <div class="stars">★★★★★</div>
                <div class="flex items-center gap-4" style="margin-bottom: 1.5rem; position: relative; z-index: 2;">
                    <div class="avatar-initials" style="background: linear-gradient(135deg, #4facfe, #00f2fe);">MR</div>
                    <div>
                        <h4 class="font-bold">Mike Ross</h4>
                        <p class="text-gray-400 text-sm">Founder</p>
                    </div>
                </div>
                <p class="text-gray-400 relative z-2">"We scaled to 1M users and Nova didn't even blink. Solid architecture."</p>
            </div>
        </div>
    </section>
`;

html = html.replace(/<!-- Testimonials -->[\s\S]*?(?=<!-- Why Choose Us -->)/, testimonialsReplacement + '\n    ');

// 4. Bento Grid (Why Choose Us)
const whyUsReplacement = `
    <!-- Why Choose Us -->
    <section id="why-us" class="section-py relative z-10 fade-up">
        <div class="container">
            <div class="text-center" style="margin-bottom: 4rem;">
                <h2 class="text-3xl font-bold text-gradient">Why Brands Choose Zeonify</h2>
                <p class="text-gray-400 mt-4">Growth isn't an accident. It's engineered.</p>
            </div>

            <div class="bento-grid">
              <div class="bento-card bento-large lift-card">
                <div class="bento-icon">⚡</div>
                <h3>Engineered for Growth</h3>
                <p>Every campaign is backed by data, psychology, and competitive research — not guesswork.</p>
              </div>
              <div class="bento-card lift-card">
                <div class="bento-icon">🎯</div>
                <h3>Full-Funnel Strategy</h3>
                <p>From first click to loyal customer.</p>
              </div>
              <div class="bento-card lift-card">
                <div class="bento-icon">🔥</div>
                <h3>Speed to Market</h3>
                <p>Launch campaigns in days, not months.</p>
              </div>
              <div class="bento-card bento-wide lift-card">
                <div class="bento-icon">📈</div>
                <div style="flex: 1;">
                    <h3>ROI-Obsessed</h3>
                    <p>Every pound spent is tracked, optimised, and reported with full transparency.</p>
                </div>
              </div>
            </div>
        </div>
    </section>
`;

html = html.replace(/<!-- Why Choose Us -->[\s\S]*?(?=<!-- CTA -->)/, whyUsReplacement + '\n    ');

// 5. CTA Glow Hover
html = html.replace('<div class="container relative z-10" style="text-align: center;">', '<div class="container relative z-10 glow-hover" style="text-align: center; padding: 3rem; border-radius: 2rem;">');

// Add fade-up to features
html = html.replace(/class="spotlight-card glass-card group"/g, 'class="spotlight-card glass-card group lift-card fade-up"');

fs.writeFileSync('index.html', html);
console.log('Updated index.html successfully.');
