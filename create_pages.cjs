const fs = require('fs');
const path = require('path');

const baseHtmlPath = path.join(__dirname, 'about.html');
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

const topParts = baseHtml.split('<!-- PAGE CONTENT -->');
const bottomParts = topParts[1].split('<!-- Footer -->');

const headHtml = topParts[0];
const footHtml = '    <!-- Footer -->' + bottomParts[1];

const careersContent = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10" style="padding-top: 10rem; min-height: 80vh;">
    <div class="container text-center" style="max-width: 56rem;">
        <h1 class="text-5xl font-bold mb-6">Join Our Team</h1>
        <p class="text-xl text-gray-400 mb-12">We are always looking for talented individuals to join our mission.</p>
        <div class="glass-card text-left" style="padding: 3rem; border-radius: 1.5rem;">
            <h3 class="text-2xl font-bold mb-4 text-white">Open Positions</h3>
            <div class="mb-6 pb-6 border-b border-gray-800" style="border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 1.5rem; padding-bottom: 1.5rem;">
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-lg font-bold text-white">Senior Frontend Engineer</h4>
                    <span style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">Remote</span>
                </div>
                <p class="text-gray-400 text-sm mb-4">React, Three.js, GSAP</p>
                <a href="mailto:careers@zeonify.com" class="btn-cta" style="display: inline-flex; padding: 0.5rem 1rem; font-size: 0.875rem;">Apply Now</a>
            </div>
            <div class="mb-6 pb-6 border-b border-gray-800" style="border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 1.5rem; padding-bottom: 1.5rem;">
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-lg font-bold text-white">Digital Marketing Manager</h4>
                    <span style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">London / Remote</span>
                </div>
                <p class="text-gray-400 text-sm mb-4">SEO, Paid Social, Strategy</p>
                <a href="mailto:careers@zeonify.com" class="btn-cta" style="display: inline-flex; padding: 0.5rem 1rem; font-size: 0.875rem;">Apply Now</a>
            </div>
        </div>
    </div>
</section>
`;

const privacyContent = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10" style="padding-top: 10rem; min-height: 80vh;">
    <div class="container" style="max-width: 56rem;">
        <h1 class="text-5xl font-bold mb-6 text-center">Privacy Policy</h1>
        <div class="glass-card text-left" style="padding: 3rem; border-radius: 1.5rem;">
            <p class="text-gray-400 mb-4">Last updated: June 2026</p>
            <h3 class="text-xl font-bold mb-2 text-white">1. Information We Collect</h3>
            <p class="text-gray-400 mb-6">We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us.</p>
            <h3 class="text-xl font-bold mb-2 text-white">2. Use of Information</h3>
            <p class="text-gray-400 mb-6">We may use the information we collect about you to provide, maintain, and improve our services, including, for example, to facilitate payments, send receipts, provide products and services you request.</p>
        </div>
    </div>
</section>
`;

const termsContent = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10" style="padding-top: 10rem; min-height: 80vh;">
    <div class="container" style="max-width: 56rem;">
        <h1 class="text-5xl font-bold mb-6 text-center">Terms of Service</h1>
        <div class="glass-card text-left" style="padding: 3rem; border-radius: 1.5rem;">
            <p class="text-gray-400 mb-4">Last updated: June 2026</p>
            <h3 class="text-xl font-bold mb-2 text-white">1. Acceptance of Terms</h3>
            <p class="text-gray-400 mb-6">By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
            <h3 class="text-xl font-bold mb-2 text-white">2. Modification</h3>
            <p class="text-gray-400 mb-6">We reserve the right to change these conditions from time to time as we see fit and your continued use of the site will signify your acceptance of any adjustment to these terms.</p>
        </div>
    </div>
</section>
`;

const cookieContent = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10" style="padding-top: 10rem; min-height: 80vh;">
    <div class="container" style="max-width: 56rem;">
        <h1 class="text-5xl font-bold mb-6 text-center">Cookie Policy</h1>
        <div class="glass-card text-left" style="padding: 3rem; border-radius: 1.5rem;">
            <p class="text-gray-400 mb-4">Last updated: June 2026</p>
            <h3 class="text-xl font-bold mb-2 text-white">What Are Cookies</h3>
            <p class="text-gray-400 mb-6">Cookies are small pieces of text sent by your web browser by a website you visit. A cookie file is stored in your web browser and allows the Service or a third-party to recognize you.</p>
            <h3 class="text-xl font-bold mb-2 text-white">How We Use Cookies</h3>
            <p class="text-gray-400 mb-6">When you use and access the Service, we may place a number of cookies files in your web browser. We use cookies to enable certain functions of the Service, to provide analytics, and to store your preferences.</p>
        </div>
    </div>
</section>
`;

fs.writeFileSync(path.join(__dirname, 'careers.html'), headHtml.replace('About Us | Zeonify', 'Careers | Zeonify') + careersContent + footHtml);
fs.writeFileSync(path.join(__dirname, 'privacy.html'), headHtml.replace('About Us | Zeonify', 'Privacy Policy | Zeonify') + privacyContent + footHtml);
fs.writeFileSync(path.join(__dirname, 'terms.html'), headHtml.replace('About Us | Zeonify', 'Terms of Service | Zeonify') + termsContent + footHtml);
fs.writeFileSync(path.join(__dirname, 'cookie.html'), headHtml.replace('About Us | Zeonify', 'Cookie Policy | Zeonify') + cookieContent + footHtml);

console.log("Pages created.");
