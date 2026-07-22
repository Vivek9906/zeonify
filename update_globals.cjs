const fs = require('fs');
const path = require('path');

const navbarHTML = `<!-- UNIFIED NAVBAR -->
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
            <!-- Mega Menu -->
            <div id="mega-menu" class="mega-menu" style="display: none; position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); margin-bottom: 24px; width: 95vw; max-width: 1000px; background: rgba(15,22,41,0.98); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 48px; box-shadow: 0 -10px 50px rgba(0,0,0,0.6); pointer-events: auto; z-index: 9999;">
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem;">
                    <!-- Column 1 -->
                    <div>
                        <h4 style="color: white; font-weight: 700; font-size: 1rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 8px;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-primary)" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                            Design &amp; Dev
                        </h4>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="/pages/services/website-development.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Website Development</a></li>
                            <li><a href="/pages/services/web-app-development.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Web App Development</a></li>
                            <li><a href="/pages/services/ecommerce-development.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">E-commerce Development</a></li>
                            <li><a href="/pages/services/ui-ux-design.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">UI/UX Design</a></li>
                        </ul>
                    </div>
                    <!-- Column 2 -->
                    <div>
                        <h4 style="color: white; font-weight: 700; font-size: 1rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 8px;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-secondary)" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                            Marketing
                        </h4>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="/pages/services/social-media-marketing.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Social Media Marketing</a></li>
                            <li><a href="/pages/services/ppc-management.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">PPC Management</a></li>
                            <li><a href="/pages/services/content-marketing.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Content Marketing</a></li>
                            <li><a href="/pages/services/email-marketing.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Email Marketing</a></li>
                        </ul>
                    </div>
                    <!-- Column 3 -->
                    <div>
                        <h4 style="color: white; font-weight: 700; font-size: 1rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 8px;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-accent)" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                            Analytics &amp; Data
                        </h4>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="/pages/services/data-analytics.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Data Analytics</a></li>
                            <li><a href="/pages/services/business-intelligence.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Business Intelligence</a></li>
                            <li><a href="/pages/services/conversion-rate-optimization.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">CRO</a></li>
                        </ul>
                    </div>
                    <!-- Column 4 -->
                    <div>
                        <h4 style="color: white; font-weight: 700; font-size: 1rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 8px;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-primary)" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                            Strategy
                        </h4>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem;">
                            <li><a href="/pages/services/digital-strategy.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Digital Strategy</a></li>
                            <li><a href="/pages/services/brand-consulting.html" style="color: #9ca3af; text-decoration: none; font-size: 0.95rem; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#9ca3af'">Brand Consulting</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <a href="/pages/work.html" class="nav-link" title="Work">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
            <span class="nav-text">Work</span>
        </a>
        <a href="/pages/careers.html" class="nav-link" title="Careers">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"></path><path d="M12 14c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5z"></path></svg>
            <span class="nav-text">Careers</span>
        </a>
        <a href="/pages/contact.html" class="nav-link" title="Contact">
            <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span class="nav-text">Contact</span>
        </a>
    </div>
</nav>`;

// Social icons using inline SVGs (no lucide dependency)
const footerHTML = `<footer class="footer relative z-10 overflow-hidden">
    <div class="container footer-grid" style="padding-top: 4rem;">
        <!-- Brand Column -->
        <div class="footer-brand">
            <a href="/index.html" class="block" style="display: flex; align-items: center; gap: 8px; text-decoration: none;">
                <img src="/new_logo.png" alt="Zeonify" style="width: 2.5rem;" class="logo-white-bg">
                <span class="logo-text" style="font-size: 1.25rem; color: #fff;">Zeonify Global</span>
            </a>
            <p style="margin-top: 1rem;">Building digital experiences that matter. Innovative solutions for forward-thinking brands.</p>
            <div style="display: flex; gap: 1rem; margin-top: 24px;">
                <a href="https://www.instagram.com/zeonifyglobal?igsh=YzlkenoxdG1lNGNu" target="_blank" class="social-icon-btn" title="Instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.facebook.com/share/18vbwyXvWK/" target="_blank" class="social-icon-btn" title="Facebook">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="https://www.linkedin.com/company/zeonify-global/" target="_blank" class="social-icon-btn" title="LinkedIn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
            </div>
        </div>
        <!-- Services -->
        <div class="footer-col">
            <h4>Services</h4>
            <a href="/pages/services/brand-consulting.html">Brand Strategy</a>
            <a href="/pages/services/website-development.html">Web Development</a>
            <a href="/pages/services/seo-optimization.html">SEO &amp; Performance</a>
            <a href="/pages/services/social-media-marketing.html">Social Media</a>
            <a href="/pages/services/content-marketing.html">Content Creation</a>
            <a href="/pages/services/performance-marketing.html">Performance Marketing</a>
        </div>
        <!-- Company -->
        <div class="footer-col">
            <h4>Company</h4>
            <a href="/pages/about.html">About Us</a>
            <a href="/pages/work.html">Our Work</a>
            <a href="/pages/careers.html">Careers</a>
            <a href="/pages/contact.html">Contact</a>
        </div>
        <!-- Resources -->
        <div class="footer-col">
            <h4>Resources</h4>
            <a href="#">Blog</a>
            <a href="/pages/work.html">Case Studies</a>
            <a href="#faq">FAQ</a>
            <a href="/pages/contact.html">Support</a>
        </div>
        <!-- Newsletter -->
        <div class="footer-newsletter">
            <h4 style="font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #475569; margin-bottom: 8px;">Stay Updated</h4>
            <p style="font-size: 14px; color: #64748b; margin-bottom: 12px;">Latest insights and industry trends.</p>
            <form>
                <input type="email" placeholder="Enter your email" required>
                <button type="submit" class="hover:opacity-90 transition-opacity">Subscribe</button>
            </form>
        </div>
    </div>
    <div class="container footer-bottom">
        <p>&copy; 2026 Zeonify. All rights reserved.</p>
        <div class="flex gap-6">
            <a href="/pages/privacy.html" style="color: #475569; text-decoration: none;" class="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="/pages/terms.html" style="color: #475569; text-decoration: none;" class="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="/pages/cookie.html" style="color: #475569; text-decoration: none;" class="hover:text-gray-300 transition-colors">Cookie Policy</a>
        </div>
    </div>
</footer>`;

function updateFile(filePath) {
    if (!filePath.endsWith('.html')) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace navbar
    const navStart = content.indexOf('<!-- UNIFIED NAVBAR -->');
    if (navStart !== -1) {
        let navEnd = content.indexOf('</nav>', navStart);
        if (navEnd !== -1) {
            navEnd += 6;
            content = content.substring(0, navStart) + navbarHTML + '\n' + content.substring(navEnd);
        }
    }

    // Replace footer — match ANY <footer ... > tag
    const footerStart = content.indexOf('<footer');
    if (footerStart !== -1) {
        let footerEnd = content.indexOf('</footer>', footerStart);
        if (footerEnd !== -1) {
            footerEnd += 9;
            // Also eat any literal \n characters or backslash-n after </footer>
            let pos = footerEnd;
            while (pos < content.length) {
                if (content[pos] === '\n' || content[pos] === '\r') {
                    pos++;
                } else if (content[pos] === '\\' && content[pos+1] === 'n') {
                    pos += 2;
                } else {
                    break;
                }
            }
            content = content.substring(0, footerStart) + footerHTML + '\n' + content.substring(pos);
        }
    }

    fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === 'dist' || file.startsWith('.')) continue;
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else {
            updateFile(fullPath);
        }
    }
}

walkDir(__dirname);
console.log("Global Nav and Footer updated across all HTML files.");
