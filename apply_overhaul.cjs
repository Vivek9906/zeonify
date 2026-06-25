const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const newFooter = `<!-- Footer -->
<footer class="footer relative z-10">
    <div class="container footer-grid">
        <!-- Brand Column -->
        <div class="footer-brand">
            <a href="index.html" class="block">
                <img src="/footer_logo.png" alt="Zeonify" style="width: 8rem; filter: brightness(0) invert(1);">
            </a>
            <p>Building digital experiences that matter. Innovative solutions for forward-thinking brands.</p>
            <div class="flex gap-4" style="margin-top: 24px;">
                <a href="#" style="width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: white;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/></svg>
                </a>
                <a href="#" style="width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: white;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>
                </a>
            </div>
        </div>
        <!-- Services -->
        <div class="footer-col">
            <h4>Services</h4>
            <a href="service-detail.html?id=brand">Brand Strategy</a>
            <a href="service-detail.html?id=web">Web Development</a>
            <a href="service-detail.html?id=seo">SEO & Performance</a>
            <a href="service-detail.html?id=social">Social Media</a>
            <a href="service-detail.html?id=video">Content Creation</a>
        </div>
        <!-- Company -->
        <div class="footer-col">
            <h4>Company</h4>
            <a href="about.html">About Us</a>
            <a href="work.html">Our Work</a>
            <a href="careers.html">Careers</a>
            <a href="contact.html">Contact</a>
        </div>
        <!-- Newsletter -->
        <div class="footer-newsletter">
            <h4 style="font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #475569; margin-bottom: 8px;">Stay Updated</h4>
            <p style="font-size: 14px; color: #64748b; margin-bottom: 12px;">Latest insights and industry trends.</p>
            <form>
                <input type="email" placeholder="Enter your email" required>
                <button type="submit">Subscribe</button>
            </form>
        </div>
    </div>
    <div class="container footer-bottom">
        <p>&copy; 2026 Zeonify. All rights reserved.</p>
        <div class="flex gap-6">
            <a href="privacy.html" style="color: #475569; text-decoration: none;">Privacy Policy</a>
            <a href="terms.html" style="color: #475569; text-decoration: none;">Terms of Service</a>
            <a href="cookie.html" style="color: #475569; text-decoration: none;">Cookie Policy</a>
        </div>
    </div>
</footer>`;

for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // 1. Remove Yellow Stripe (Ribbon)
  content = content.replace(/<!-- (Vertical Guide \/ Ribbon|RIBBON CONTAINER) -->[\s\S]*?<\/div>\s*<!-- BACKGROUND GRADIENTS -->/, '<!-- BACKGROUND GRADIENTS -->');

  // 2. Replace Footer
  content = content.replace(/<!-- Footer -->\s*<footer class="footer relative z-10">[\s\S]*?<\/footer>/, newFooter);
  
  // 3. Make sure Navbar doesn't have inline width sizing that conflicts
  // The CSS update handles .navbar, we just remove conflicting inline styles on the nav wrapper if present.

  fs.writeFileSync(path.join(dir, file), content);
  console.log('Updated:', file);
}
