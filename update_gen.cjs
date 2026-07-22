const fs = require('fs');

const content = `const fs = require('fs');
const path = require('path');

const serviceData = JSON.parse(fs.readFileSync(path.join(__dirname, 'service_data.json'), 'utf8'));

const dir = path.join(__dirname, 'pages', 'services');

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const navbarHTML = \`<!-- UNIFIED NAVBAR -->
<nav id="navbar" class="main-nav relative">
    <div class="nav-indicator absolute" style="background: rgba(14, 165, 233, 0.15); border-radius: 9999px; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); pointer-events: none; z-index: 0;"></div>
    <div class="nav-links relative z-10">
        <a href="/index.html" class="nav-link" title="Home">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span class="nav-text">Home</span>
        </a>
        <a href="/pages/about.html" class="nav-link" title="About">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="10" r="3"></circle><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path></svg>
            <span class="nav-text">About</span>
        </a>
        <div class="nav-item" style="position: relative; display: flex;">
            <a href="#" id="services-nav-link" class="nav-link" title="Services" style="display: flex; align-items: center; gap: 4px;">
                <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                <span class="nav-text">Services</span>
            </a>
        </div>
        <a href="/pages/work.html" class="nav-link" title="Work">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
            <span class="nav-text">Work</span>
        </a>
        <a href="/pages/contact.html" class="nav-link" title="Contact">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span class="nav-text">Contact</span>
        </a>
    </div>
</nav>\`;

const footerHTML = \`<!-- UNIFIED FOOTER -->
<footer class="section-py relative z-10" style="background: var(--color-dark-bg); border-top: 1px solid rgba(255,255,255,0.05); padding-bottom: 2rem;">
    <div class="container">
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 3rem; margin-bottom: 4rem;">
            <div>
                <a href="/index.html" class="brand-logo" style="display: flex; align-items: center; gap: 8px; margin-bottom: 1.5rem;">
                    <img src="/new_logo.png" alt="Zeonify Logo" class="logo-white-bg" style="width: 3rem;">
                    <span class="logo-text" style="font-size: 1.5rem; color: #fff;">Zeonify Global</span>
                </a>
                <p style="color: #9ca3af; font-size: 0.875rem; line-height: 1.6; margin-bottom: 1.5rem;">
                    Engineering growth through elite digital strategy, high-performance web architecture, and data-driven marketing.
                </p>
            </div>
            <div>
                <h4 style="color: white; font-weight: bold; margin-bottom: 1.5rem;">Services</h4>
                <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <li><a href="/pages/services/website-development.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">Web Development</a></li>
                    <li><a href="/pages/services/social-media-marketing.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">Digital Marketing</a></li>
                    <li><a href="/pages/services/seo-optimization.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">SEO & Growth</a></li>
                    <li><a href="/pages/services/ui-ux-design.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">UI/UX Design</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: white; font-weight: bold; margin-bottom: 1.5rem;">Company</h4>
                <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <li><a href="/pages/about.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">About Us</a></li>
                    <li><a href="/pages/work.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">Our Work</a></li>
                    <li><a href="/pages/careers.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">Careers</a></li>
                    <li><a href="/pages/contact.html" style="color: #9ca3af; transition: color 0.3s; font-size: 0.875rem;">Contact</a></li>
                </ul>
            </div>
            <div>
                <h4 style="color: white; font-weight: bold; margin-bottom: 1.5rem;">Stay Updated</h4>
                <p style="color: #9ca3af; font-size: 0.875rem; margin-bottom: 1rem;">Get the latest digital growth strategies in your inbox.</p>
                <div style="display: flex; gap: 0.5rem;">
                    <input type="email" placeholder="Email address" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 0.5rem; padding: 0.5rem 1rem; font-size: 0.875rem; color: white; outline: none; width: 100%;">
                    <button style="background: var(--color-brand-primary); color: white; font-weight: bold; padding: 0.5rem 1rem; border-radius: 0.5rem; border: none; cursor: pointer;">→</button>
                </div>
            </div>
        </div>
        <div style="padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <p style="color: #6b7280; font-size: 0.875rem;">© 2024 Zeonify Global. All rights reserved.</p>
        </div>
    </div>
</footer>\`;

const template = (slug, data) => \`<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>\${data.title} Services | Zeonify Global</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/src/style.css">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        /* Scoped Service Page Layout CSS */
        .sp-hero { padding-top: 8rem; padding-bottom: 5rem; text-align: center; }
        .sp-hero-badge { display: inline-block; padding: 0.5rem 1rem; background: rgba(14, 165, 233, 0.2); color: var(--color-brand-primary); border-radius: 9999px; font-weight: 600; font-size: 0.875rem; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 1.5rem; }
        .sp-hero-title { font-size: 2.5rem; line-height: 1.2; margin-bottom: 1.5rem; font-family: var(--font-heading); font-weight: 700; }
        .sp-hero-desc { font-size: 1.125rem; color: var(--color-text-muted); max-width: 48rem; margin: 0 auto 2.5rem auto; line-height: 1.6; }
        .sp-hero-actions { display: flex; justify-content: center; gap: 1rem; margin-bottom: 3rem; }
        .sp-hero-visual { width: 100%; aspect-ratio: 16/9; background: linear-gradient(135deg, var(--color-dark-bg), rgba(14, 165, 233, 0.2)); border: 1px solid var(--border-glass); border-radius: 24px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
        .sp-hero-visual .lucide { width: 6rem; height: 6rem; color: rgba(14, 165, 233, 0.3); }

        .sp-section { padding: 6rem 0; }
        .sp-section-header { text-align: center; margin-bottom: 4rem; }
        .sp-section-eyebrow { color: var(--color-brand-primary); font-size: 0.875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 1rem; }
        .sp-section-title { font-size: 2rem; margin-bottom: 1rem; font-family: var(--font-heading); font-weight: 700; }
        .sp-section-desc { color: var(--color-text-muted); max-width: 48rem; margin: 0 auto; line-height: 1.6; }

        .sp-grid-4 { display: grid; gap: 2rem; grid-template-columns: 1fr; }
        .sp-card { background: var(--bg-glass); border: 1px solid var(--border-glass); padding: 2rem; border-radius: 24px; transition: transform 0.3s ease; }
        .sp-card:hover { transform: translateY(-5px); }
        .sp-card-icon { width: 3rem; height: 3rem; display: flex; align-items: center; justify-content: center; background: rgba(14, 165, 233, 0.1); color: var(--color-brand-primary); border-radius: 50%; margin-bottom: 1rem; }
        .sp-card-title { font-size: 1.25rem; margin-bottom: 0.5rem; font-weight: bold; font-family: var(--font-heading); }
        .sp-card-desc { color: var(--color-text-muted); font-size: 0.875rem; line-height: 1.6; }

        .sp-feature { display: grid; grid-template-columns: 1fr; gap: 3rem; align-items: center; margin-bottom: 6rem; }
        .sp-feature:last-child { margin-bottom: 0; }
        .sp-feature-visual { aspect-ratio: 4/3; background: linear-gradient(135deg, var(--color-dark-bg), rgba(139, 92, 246, 0.2)); border: 1px solid var(--border-glass); border-radius: 3rem; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
        .sp-feature-visual.brand-secondary { background: linear-gradient(135deg, var(--color-dark-bg), rgba(20, 184, 166, 0.2)); }
        .sp-feature-visual.brand-accent { background: linear-gradient(135deg, var(--color-dark-bg), rgba(14, 165, 233, 0.2)); }
        
        .sp-feature-visual .lucide { width: 8rem; height: 8rem; color: rgba(139, 92, 246, 0.4); }
        .sp-feature-visual.brand-secondary .lucide { color: rgba(20, 184, 166, 0.4); }
        .sp-feature-visual.brand-accent .lucide { color: rgba(14, 165, 233, 0.4); }
        
        .sp-feature-content h3 { font-size: 2rem; margin-bottom: 1.5rem; font-family: var(--font-heading); font-weight: 700;}
        .sp-feature-content p { color: var(--color-text-muted); font-size: 1.125rem; line-height: 1.6; margin-bottom: 2rem; }
        .sp-feature-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 1rem; }
        .sp-feature-list li { display: flex; align-items: center; gap: 0.75rem; color: #ddd; font-weight: 500; }
        .sp-feature-list li .lucide { color: var(--color-brand-secondary); background: rgba(139, 92, 246, 0.1); padding: 0.25rem; border-radius: 50%; width: 1.5rem; height: 1.5rem; }

        .sp-faq-list { display: flex; flex-direction: column; gap: 1rem; max-width: 48rem; margin: 0 auto; }
        .sp-faq-item { background: var(--bg-glass); border: 1px solid var(--border-glass); border-radius: 16px; overflow: hidden; transition: background 0.3s; }
        .sp-faq-item:hover { background: rgba(255,255,255,0.1); }
        .sp-faq-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; background: none; border: none; color: white; cursor: pointer; text-align: left; font-size: 1.125rem; font-weight: 600; font-family: inherit; }
        .sp-faq-icon { display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background: rgba(255,255,255,0.1); border-radius: 50%; transition: transform 0.3s; }
        .sp-faq-btn[aria-expanded="true"] .sp-faq-icon { transform: rotate(180deg); }
        .sp-faq-content { max-height: 0; overflow: hidden; transition: max-height 0.3s ease-out; background: rgba(0,0,0,0.2); }
        .sp-faq-content p { padding: 1.25rem 1.5rem; color: var(--color-text-muted); line-height: 1.6; }

        .sp-testimonials { position: relative; max-width: 64rem; margin: 0 auto; padding-bottom: 5rem; height: 120vh; }
        .sp-testimonial-card { position: sticky; background: linear-gradient(135deg, #1E293B, #0F172A); border: 1px solid var(--border-glass); border-radius: 2.5rem; padding: 3rem; display: flex; flex-direction: column; gap: 2rem; align-items: center; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); }
        .sp-testimonial-card.t1 { top: 100px; z-index: 10; }
        .sp-testimonial-card.t2 { top: 140px; z-index: 20; background: linear-gradient(135deg, #1E3A8A, #172554); margin-top: 4rem; }
        .sp-testimonial-avatar { width: 8rem; height: 8rem; flex-shrink: 0; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 6px solid rgba(255,255,255,0.1); }
        .sp-testimonial-avatar .lucide { width: 3rem; height: 3rem; color: white; }
        .sp-testimonial-card.t1 .sp-testimonial-avatar { background: rgba(14, 165, 233, 0.2); border-color: rgba(14, 165, 233, 0.3); }
        .sp-testimonial-card.t1 .sp-testimonial-avatar .lucide { color: var(--color-brand-primary); }
        .sp-testimonial-card.t2 .sp-testimonial-avatar { background: rgba(139, 92, 246, 0.2); border-color: rgba(139, 92, 246, 0.3); }
        .sp-testimonial-card.t2 .sp-testimonial-avatar .lucide { color: var(--color-brand-secondary); }
        .sp-testimonial-text { font-size: 1.5rem; font-weight: 600; line-height: 1.5; margin-bottom: 1.5rem; text-align: center; }
        .sp-testimonial-author { font-size: 1.25rem; font-weight: bold; text-align: center; font-family: var(--font-heading); }
        .sp-testimonial-company { color: var(--color-brand-primary); font-weight: 500; text-align: center; }
        .sp-testimonial-card.t2 .sp-testimonial-company { color: var(--color-brand-secondary); }

        .sp-cta { background: linear-gradient(90deg, var(--color-brand-primary), var(--color-brand-secondary)); border-radius: 3rem; padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; overflow: hidden; margin: 4rem auto; max-width: 1440px; }
        .sp-cta-content { position: relative; z-index: 10; }
        .sp-cta-title { font-size: 2.5rem; font-weight: 900; margin-bottom: 1rem; color: white; font-family: var(--font-heading); }
        .sp-cta-desc { font-size: 1.25rem; font-weight: 500; color: rgba(255,255,255,0.9); margin-bottom: 2rem; }
        .sp-cta-btn { display: inline-flex; align-items: center; gap: 0.75rem; background: var(--color-dark-bg); color: white; padding: 1rem 2rem; border-radius: 9999px; font-weight: bold; font-size: 1.125rem; transition: transform 0.3s, background 0.3s; }
        .sp-cta-btn:hover { background: #000; transform: translateY(-3px); }
        .sp-cta-visual { margin-top: 2rem; background: rgba(255,255,255,0.1); border-radius: 2rem; padding: 3rem; border: 1px solid rgba(255,255,255,0.2); }
        .sp-cta-visual .lucide { width: 8rem; height: 8rem; color: rgba(255,255,255,0.5); }

        @media (min-width: 768px) {
            .sp-hero { padding-top: 10rem; }
            .sp-hero-title { font-size: 3.5rem; }
            .sp-section-title { font-size: 2.5rem; }
            .sp-grid-4 { grid-template-columns: repeat(2, 1fr); }
            .sp-testimonial-card { flex-direction: row; text-align: left; padding: 4rem; gap: 3rem; }
            .sp-testimonial-text, .sp-testimonial-author, .sp-testimonial-company { text-align: left; }
            .sp-testimonial-text { font-size: 1.75rem; }
            .sp-cta { padding: 5rem 4rem; flex-direction: row; text-align: left; justify-content: space-between; align-items: center; }
            .sp-cta-title { font-size: 3.5rem; }
            .sp-cta-visual { margin-top: 0; }
        }

        @media (min-width: 1024px) {
            .sp-hero-title { font-size: 4rem; }
            .sp-hero-visual { aspect-ratio: 21/9; }
            .sp-grid-4 { grid-template-columns: repeat(4, 1fr); gap: 2rem; }
            .sp-feature { grid-template-columns: repeat(2, 1fr); gap: 6rem; }
            .sp-feature.reverse .sp-feature-visual { order: 2; }
            .sp-feature.reverse .sp-feature-content { order: 1; }
        }
    </style>
</head>
<body>
    <!-- TOPBAR -->
    <nav id="topbar" class="topbar">
        <div class="container topbar-inner">
            <a href="/index.html" class="brand-logo" style="display: flex; align-items: center; gap: 8px;">
                <img src="/new_logo.png" alt="Zeonify Logo" class="logo-white-bg" style="width: 3rem;">
                <span class="logo-text" style="font-size: 1.5rem; color: #fff;">Zeonify Global</span>
            </a>
            <a href="/pages/contact.html" class="btn-cta group">
                <span>Start Your Project</span>
                <span style="transition: transform 0.3s;" class="group-hover:translate-x-1">→</span>
            </a>
        </div>
    </nav>

    \${navbarHTML}

    <main>
        <!-- Hero Section -->
        <section class="sp-hero container fade-up">
            <span class="sp-hero-badge">Premium Service</span>
            <h1 class="sp-hero-title">
                \${data.title} Solutions That Drive Growth
            </h1>
            <p class="sp-hero-desc">\${data.desc}</p>
            <div class="sp-hero-actions">
                <a href="/pages/contact.html" class="btn-primary">Book Consultation</a>
            </div>
            <div class="sp-hero-visual">
                <i data-lucide="rocket"></i>
            </div>
        </section>

        <!-- Sub-hero: Methodology & Deliverables -->
        <section class="sp-section container fade-up">
            <div class="sp-section-header">
                <p class="sp-section-eyebrow">Our Approach</p>
                <h2 class="sp-section-title">Engineered for Sustainable Results</h2>
                <p class="sp-section-desc">\${data.methodology}</p>
            </div>
            <div class="sp-grid-4">
                \${(data.deliverables || []).slice(0, 4).map((item, index) => \`
                <article class="sp-card">
                    <div class="sp-card-icon">
                        <i data-lucide="\${['target', 'layers', 'shield', 'zap'][index] || 'check-circle'}"></i>
                    </div>
                    <p class="sp-card-title">\${item}</p>
                    <p class="sp-card-desc">An essential component of our comprehensive \${data.title.toLowerCase()} strategy designed for maximum ROI.</p>
                </article>
                \`).join('')}
            </div>
        </section>

        <!-- Alternating Features (whyUs) -->
        <section class="sp-section container fade-up">
            <div style="display: flex; flex-direction: column; gap: 6rem;">
                \${(data.whyUs || []).map((item, index) => {
                    const theme = ['brand-primary', 'brand-secondary', 'brand-accent'][index % 3];
                    const icon = ['cpu', 'trending-up', 'award'][index % 3];
                    const reverse = index % 2 !== 0 ? 'reverse' : '';
                    return \`
                    <article class="sp-feature \${reverse}">
                        <div class="sp-feature-visual \${theme}">
                            <i data-lucide="\${icon}"></i>
                        </div>
                        <div class="sp-feature-content">
                            <h3>\${item.title}</h3>
                            <p>\${item.desc}</p>
                            <ul class="sp-feature-list">
                                <li><i data-lucide="check"></i> Proven Methodology</li>
                                <li><i data-lucide="check"></i> Data-Driven Execution</li>
                            </ul>
                        </div>
                    </article>
                    \`;
                }).join('')}
            </div>
        </section>

        <!-- FAQ -->
        <section class="sp-section container fade-up">
            <div class="sp-section-header">
                <h2 class="sp-section-title">Frequently Asked Questions</h2>
                <p class="sp-section-desc">Clear answers for your most pressing questions.</p>
            </div>
            <div class="sp-faq-list">
                \${(data.faq || []).map((faq, i) => \`
                <div class="sp-faq-item">
                    <button type="button" class="sp-faq-btn" aria-expanded="false" onclick="toggleAccordion(this)">
                        <span>\${faq.q}</span>
                        <span class="sp-faq-icon">
                            <i data-lucide="chevron-down" style="width: 1rem; height: 1rem;"></i>
                        </span>
                    </button>
                    <div class="sp-faq-content">
                        <p>\${faq.a}</p>
                    </div>
                </div>
                \`).join('')}
            </div>
        </section>

        <!-- Testimonials -->
        <section class="sp-section container fade-up">
            <div class="sp-section-header">
                <h2 class="sp-section-title">What Our Clients Say</h2>
                <p class="sp-section-desc">Real stories from businesses we've accelerated.</p>
            </div>
            <div class="sp-testimonials">
                <div class="sp-testimonial-card t1">
                    <div class="sp-testimonial-avatar">
                        <i data-lucide="quote"></i>
                    </div>
                    <div>
                        <p class="sp-testimonial-text">"Zeonify transformed our digital presence entirely. Their \${data.title} strategies brought us leads we never thought possible."</p>
                        <p class="sp-testimonial-author">Marketing Director</p>
                        <p class="sp-testimonial-company">Enterprise SaaS Company</p>
                    </div>
                </div>
                <div class="sp-testimonial-card t2">
                    <div class="sp-testimonial-avatar">
                        <i data-lucide="quote"></i>
                    </div>
                    <div>
                        <p class="sp-testimonial-text">"The ROI we've seen since partnering with them for \${data.title} has been astronomical. Truly a game-changer."</p>
                        <p class="sp-testimonial-author">VP of Growth</p>
                        <p class="sp-testimonial-company">Tech Startup</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="container fade-up" style="padding-bottom: 4rem;">
            <div class="sp-cta">
                <div class="sp-cta-content">
                    <h2 class="sp-cta-title">Where Brand Meets Innovation</h2>
                    <p class="sp-cta-desc">Ready to accelerate your growth with our \${data.title} solutions?</p>
                    <a href="/pages/contact.html" class="sp-cta-btn">
                        Start Your Project
                        <i data-lucide="arrow-right"></i>
                    </a>
                </div>
                <div class="sp-cta-visual">
                    <i data-lucide="rocket"></i>
                </div>
            </div>
        </section>
    </main>

    \${footerHTML}

    <script type="module" src="/src/main.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
            setTimeout(() => {
                document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
            }, 100);
        });

        function toggleAccordion(btn) {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            document.querySelectorAll('.sp-faq-btn').forEach(otherBtn => {
                if (otherBtn !== btn) {
                    otherBtn.setAttribute('aria-expanded', 'false');
                    otherBtn.nextElementSibling.style.maxHeight = null;
                }
            });
            btn.setAttribute('aria-expanded', !isExpanded);
            const content = btn.nextElementSibling;
            if (!isExpanded) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        }
    </script>
</body>
</html>\`;

Object.keys(serviceData).forEach(slug => {
    fs.writeFileSync(path.join(dir, slug + '.html'), template(slug, serviceData[slug]));
});

console.log('Successfully generated 24 detailed premium service pages in /pages/services/');
`;
fs.writeFileSync(require('path').join(__dirname, 'generate_services.cjs'), content);
