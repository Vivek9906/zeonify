const fs = require('fs');
const cssAppends = `
/* GLOBAL SPACING & RESET */
*, *::before, *::after { box-sizing: border-box; }
body { overflow-x: hidden; }

.section-py { padding: 100px 0; }
@media (max-width: 768px) {
  .section-py { padding: 64px 0; }
  .container { padding: 0 20px; }
  h1 { font-size: clamp(1.8rem, 8vw, 3rem) !important; }
  h2 { font-size: clamp(1.5rem, 6vw, 2.5rem) !important; }
  [class*="-grid"] { grid-template-columns: 1fr !important; }
  .navbar { padding: 8px 16px; }
  .nav-link { font-size: 12px; }
}

.text-gradient {
    background: linear-gradient(135deg, #fff 0%, #94a3b8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

/* ANIMATIONS */
@keyframes shimmer { 
    0%, 100% { background-position: 0% 50%; } 
    50% { background-position: 100% 50%; } 
}

.fade-up { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
.fade-up.visible { opacity: 1; transform: translateY(0); }

.lift-card { transition: transform 0.2s ease, border-color 0.2s ease; }
.lift-card:hover { transform: translateY(-4px); border-color: rgba(0,194,255,0.3); }

.glow-hover { transition: box-shadow 0.3s ease; }
.glow-hover:hover { box-shadow: 0 0 30px rgba(0,194,255,0.15), 0 0 60px rgba(0,194,255,0.05); }

/* BRANDS MARQUEE (NEW) */
.brands-section { padding: 48px 0; border-top: 1px solid rgba(255,255,255,0.06); border-bottom: 1px solid rgba(255,255,255,0.06); overflow: hidden; background: rgba(255,255,255,0.02); }
.brands-label { text-align: center; font-size: 11px; letter-spacing: 0.2em; color: #475569; text-transform: uppercase; margin-bottom: 32px; }
.marquee-wrapper { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent); mask-image: linear-gradient(90deg, transparent, black 15%, black 85%, transparent); }
.marquee-track-text { display: flex; align-items: center; gap: 32px; width: max-content; animation: marquee-scroll-text 30s linear infinite; }
.marquee-track-text:hover { animation-play-state: paused; }
.brand-badge { font-size: 15px; font-weight: 600; color: #64748b; letter-spacing: 0.05em; white-space: nowrap; transition: color 0.2s; }
.brand-badge:hover { color: #e2e8f0; }
.brand-divider { color: #FFD700; font-size: 10px; opacity: 0.5; }
@keyframes marquee-scroll-text { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* STATS */
.stat-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 32px; text-align: center; }
.stat-number { font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, #fff, #00C2FF); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

/* TESTIMONIALS */
.testimonial-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 28px; position: relative; }
.quote-icon { position: absolute; top: 16px; left: 16px; color: #FFD700; font-size: 4rem; opacity: 0.3; line-height: 1; font-family: Georgia, serif; }
.avatar-initials { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; color: #fff; flex-shrink: 0; }
.stars { color: #FFD700; font-size: 14px; margin-bottom: 16px; letter-spacing: 2px; }

/* BENTO GRID */
.bento-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: auto; gap: 16px; }
.bento-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 28px; transition: border-color 0.3s, background 0.3s; }
.bento-card:hover { border-color: rgba(0,194,255,0.3); background: rgba(0,194,255,0.04); }
.bento-large { grid-column: span 2; }
.bento-wide { grid-column: span 3; display: flex; align-items: center; gap: 24px; }
.bento-icon { font-size: 2rem; margin-bottom: 12px; }
.bento-card h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: 8px; }
.bento-card p { font-size: 0.9rem; color: #94a3b8; line-height: 1.6; }
@media (max-width: 768px) { .bento-large, .bento-wide { grid-column: span 1; } .bento-wide { flex-direction: column; align-items: flex-start; } }

/* ABOUT - TIMELINE */
.eyebrow-tag { display: inline-block; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: #00C2FF; border: 1px solid rgba(0,194,255,0.3); padding: 6px 16px; border-radius: 100px; margin-bottom: 20px; }
.story-header { text-align: center; margin-bottom: 64px; }
.timeline { position: relative; max-width: 700px; margin: 0 auto; }
.timeline::before { content: ''; position: absolute; left: 80px; top: 0; bottom: 0; width: 1px; background: rgba(255,255,255,0.1); }
.timeline-item { display: flex; gap: 32px; margin-bottom: 48px; position: relative; }
.timeline-year { min-width: 64px; font-size: 13px; font-weight: 700; color: #FFD700; text-align: right; padding-top: 4px; }
.timeline-content { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 20px 24px; flex: 1; }
.timeline-content::before { content: ''; position: absolute; left: 76px; top: 20px; width: 8px; height: 8px; background: #00C2FF; border-radius: 50%; border: 2px solid #0a0e1a; box-shadow: 0 0 0 4px rgba(0,194,255,0.2); }
.timeline-content h3 { font-size: 1rem; font-weight: 600; margin-bottom: 6px; }
.timeline-content p { font-size: 0.9rem; color: #94a3b8; line-height: 1.6; margin: 0; }
@media (max-width: 600px) { .timeline::before { display: none; } .timeline-item { flex-direction: column; gap: 8px; } .timeline-year { text-align: left; } .timeline-content::before { display: none; } }

/* ABOUT - VALUES STRIP */
.values-strip { padding: 64px 0; border-top: 1px solid rgba(255,255,255,0.06); }
.values-grid { display: flex; justify-content: center; gap: 48px; flex-wrap: wrap; }
.value-item { display: flex; flex-direction: column; align-items: center; gap: 10px; }
.value-icon { font-size: 1.75rem; }
.value-label { font-size: 13px; font-weight: 500; color: #94a3b8; letter-spacing: 0.05em; }

/* CAREERS */
.perks-row { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-bottom: 56px; }
.perk-chip { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 100px; padding: 8px 16px; font-size: 13px; color: #cbd5e1; }
.jobs-list { display: flex; flex-direction: column; gap: 16px; max-width: 860px; margin: 0 auto; }
.job-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 28px 32px; transition: border-color 0.3s; }
.job-card:hover { border-color: rgba(0,194,255,0.3); }
.job-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.job-title { font-size: 1.15rem; font-weight: 600; margin: 0 0 6px; }
.job-meta { font-size: 13px; color: #64748b; display: flex; align-items: center; gap: 8px; }
.job-dept { color: #00C2FF; font-weight: 500; }
.job-dot { color: #334155; }
.job-badges { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.badge { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; padding: 4px 12px; border-radius: 100px; }
.badge-remote { background: rgba(16,185,129,0.15); color: #34d399; border: 1px solid rgba(16,185,129,0.25); }
.badge-hybrid { background: rgba(99,102,241,0.15); color: #a5b4fc; border: 1px solid rgba(99,102,241,0.25); }
.btn-apply { background: #00C2FF; color: #0a0e1a; font-size: 13px; font-weight: 700; padding: 8px 18px; border-radius: 100px; text-decoration: none; white-space: nowrap; transition: opacity 0.2s; }
.btn-apply:hover { opacity: 0.85; }
.job-desc { font-size: 0.9rem; color: #94a3b8; line-height: 1.7; margin: 0; }
.no-fit-cta { text-align: center; margin-top: 48px; padding-top: 48px; border-top: 1px solid rgba(255,255,255,0.06); }
.no-fit-cta p { color: #64748b; margin-bottom: 16px; }
.btn-ghost { color: #00C2FF; font-weight: 600; text-decoration: none; border: 1px solid rgba(0,194,255,0.3); padding: 10px 24px; border-radius: 100px; transition: background 0.2s; }
.btn-ghost:hover { background: rgba(0,194,255,0.08); }

/* CONTACT */
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; padding: 100px 0; }
.contact-cards { display: flex; flex-direction: column; gap: 12px; margin-top: 32px; }
.contact-card { display: flex; align-items: center; gap: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 18px 20px; text-decoration: none; color: inherit; transition: border-color 0.2s; }
.contact-card:hover { border-color: rgba(0,194,255,0.3); }
.contact-card-icon { font-size: 1.5rem; width: 44px; flex-shrink: 0; text-align: center; }
.contact-card-title { font-size: 13px; color: #64748b; margin-bottom: 3px; }
.contact-card-value { font-size: 14px; font-weight: 500; color: #00C2FF; }
.contact-form-wrap { position: sticky; top: 100px; }
.contact-form { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 24px; padding: 36px; }
.form-group { margin-bottom: 20px; }
.form-group label { display: block; font-size: 13px; color: #94a3b8; margin-bottom: 8px; font-weight: 500; }
.form-group input, .form-group select, .form-group textarea { width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 12px 16px; color: #fff; font-size: 14px; outline: none; transition: border-color 0.2s; box-sizing: border-box; }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: rgba(0,194,255,0.5); }
.form-group select option { background: #0f1629; }
@media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; gap: 48px; } .contact-form-wrap { position: static; } }

/* SERVICE DETAIL */
.service-icon-sm { width: 72px; height: 72px; border-radius: 18px; overflow: hidden; margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 2rem; background: rgba(255,255,255,0.05); }
.service-tagline { font-size: 1.1rem; color: #00C2FF; margin-top: 12px; }
.service-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 40px; padding: 60px 0; align-items: start; }
.service-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 36px; }
.service-features { list-style: none; padding: 0; margin-top: 24px; display: flex; flex-direction: column; gap: 12px; }
.service-features li { display: flex; align-items: center; gap: 12px; font-size: 14px; color: #cbd5e1; }
.service-features li::before { content: '✓'; color: #00C2FF; font-weight: 700; flex-shrink: 0; }
.service-cta-card { background: linear-gradient(135deg, rgba(0,194,255,0.08), rgba(99,102,241,0.08)); border: 1px solid rgba(0,194,255,0.2); border-radius: 20px; padding: 28px; position: sticky; top: 100px; }
.cta-eyebrow { font-size: 12px; letter-spacing: 0.1em; color: #00C2FF; text-transform: uppercase; margin-bottom: 8px; }
.service-cta-card h3 { font-size: 1.1rem; font-weight: 600; line-height: 1.5; color: white; }
@media (max-width: 768px) { .service-grid { grid-template-columns: 1fr; } .service-cta-card { position: static; } }

/* WORK PAGE OVERFLOW FIX */
.project-card { overflow: hidden; position: relative; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); }
.project-overlay { position: absolute; bottom: 0; left: 0; right: 0; z-index: 20; background: linear-gradient(to top, rgba(10,14,26,0.95), transparent); padding: 40px 20px 20px; }

`;
fs.appendFileSync('src/style.css', cssAppends);
console.log('Appended CSS successfully.');
