const fs = require('fs');
const path = require('path');

const files = ['index.html', 'about.html', 'contact.html', 'work.html', 'service-detail.html', 'services.html'];

const topbarHtml = 
    "<!-- TOPBAR -->\n" +
    "<nav id=\"topbar\" class=\"topbar\">\n" +
    "    <div class=\"container topbar-inner\">\n" +
    "        <a href=\"index.html\" class=\"brand-logo\">\n" +
    "            <img src=\"/Your_paragraph_text__1_-removebg-preview.png\" alt=\"Zeonify Logo\">\n" +
    "        </a>\n" +
    "        <a href=\"contact.html\" class=\"btn-cta group\">\n" +
    "            <span>Get Free Consultation</span>\n" +
    "            <span style=\"transition: transform 0.3s;\" class=\"group-hover:translate-x-1\">→</span>\n" +
    "        </a>\n" +
    "    </div>\n" +
    "</nav>\n";

const navbarHtml = 
    "<!-- NAVBAR -->\n" +
    "<nav id=\"navbar\" class=\"navbar\">\n" +
    "    <div class=\"w-full h-full flex items-center justify-center\">\n" +
    "        <div class=\"nav-links no-scrollbar\">\n" +
    "            <a href=\"index.html\" class=\"nav-link\">Home</a>\n" +
    "            <a href=\"about.html\" class=\"nav-link\">About</a>\n" +
    "            <a href=\"index.html#features\" class=\"nav-link\">Services</a>\n" +
    "            <a href=\"work.html\" class=\"nav-link\">Work</a>\n" +
    "            <a href=\"contact.html\" class=\"nav-link\">Contact</a>\n" +
    "            <a href=\"careers.html\" class=\"nav-link\">Careers</a>\n" +
    "        </div>\n" +
    "    </div>\n" +
    "</nav>\n";

const footerHtml = 
    "<!-- Footer -->\n" +
    "<footer class=\"footer relative z-10\">\n" +
    "    <div class=\"container grid grid-cols-1 md:grid-cols-4 gap-8 mb-16\">\n" +
    "        <!-- Brand Column -->\n" +
    "        <div class=\"flex flex-col gap-6\">\n" +
    "            <a href=\"index.html\" class=\"block\">\n" +
    "                <img src=\"/footer_logo.png\" alt=\"Zeonify\" style=\"width: 8rem; filter: brightness(0) invert(1);\">\n" +
    "            </a>\n" +
    "            <p class=\"footer-link\">\n" +
    "                Building digital experiences that matter. Innovative solutions for forward-thinking brands.\n" +
    "            </p>\n" +
    "            <div class=\"flex gap-4\">\n" +
    "                <a href=\"#\" style=\"width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: white;\">\n" +
    "                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z\"/></svg>\n" +
    "                </a>\n" +
    "                <a href=\"#\" style=\"width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: white;\">\n" +
    "                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z\"/></svg>\n" +
    "                </a>\n" +
    "                <a href=\"#\" style=\"width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: white;\">\n" +
    "                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z\"/></svg>\n" +
    "                </a>\n" +
    "            </div>\n" +
    "        </div>\n" +
    "        <!-- Services -->\n" +
    "        <div>\n" +
    "            <h4 class=\"footer-title\">Services</h4>\n" +
    "            <ul class=\"flex flex-col gap-4\">\n" +
    "                <li><a href=\"service-detail.html?id=brand\" class=\"footer-link\">Brand Strategy</a></li>\n" +
    "                <li><a href=\"service-detail.html?id=web\" class=\"footer-link\">Web Development</a></li>\n" +
    "                <li><a href=\"service-detail.html?id=seo\" class=\"footer-link\">SEO & Performance</a></li>\n" +
    "                <li><a href=\"service-detail.html?id=social\" class=\"footer-link\">Social Media</a></li>\n" +
    "                <li><a href=\"service-detail.html?id=video\" class=\"footer-link\">Content Creation</a></li>\n" +
    "            </ul>\n" +
    "        </div>\n" +
    "        <!-- Company -->\n" +
    "        <div>\n" +
    "            <h4 class=\"footer-title\">Company</h4>\n" +
    "            <ul class=\"flex flex-col gap-4\">\n" +
    "                <li><a href=\"about.html\" class=\"footer-link\">About Us</a></li>\n" +
    "                <li><a href=\"work.html\" class=\"footer-link\">Our Work</a></li>\n" +
    "                <li><a href=\"careers.html\" class=\"footer-link\">Careers</a></li>\n" +
    "                <li><a href=\"contact.html\" class=\"footer-link\">Contact</a></li>\n" +
    "            </ul>\n" +
    "        </div>\n" +
    "        <!-- Newsletter -->\n" +
    "        <div>\n" +
    "            <h4 class=\"footer-title\">Stay Updated</h4>\n" +
    "            <p class=\"footer-link\" style=\"margin-bottom: 1rem;\">Latest insights and industry trends.</p>\n" +
    "            <form class=\"flex flex-col gap-3\">\n" +
    "                <input type=\"email\" placeholder=\"Enter your email\" class=\"input-field\">\n" +
    "                <button type=\"submit\" class=\"btn-submit\">Subscribe</button>\n" +
    "            </form>\n" +
    "        </div>\n" +
    "    </div>\n" +
    "    <div class=\"container\" style=\"border-top: 1px solid rgba(255,255,255,0.05); padding-top: 2rem; display: flex; flex-direction: column; gap: 1rem;\">\n" +
    "        <div class=\"flex flex-col md:flex-row justify-between items-center gap-4\">\n" +
    "            <p class=\"text-sm text-gray-400\">&copy; 2026 Zeonify. All rights reserved.</p>\n" +
    "            <div class=\"flex gap-6 text-sm text-gray-400\">\n" +
    "                <a href=\"privacy.html\" class=\"hover:text-white transition-colors\">Privacy Policy</a>\n" +
    "                <a href=\"terms.html\" class=\"hover:text-white transition-colors\">Terms of Service</a>\n" +
    "                <a href=\"cookie.html\" class=\"hover:text-white transition-colors\">Cookie Policy</a>\n" +
    "            </div>\n" +
    "        </div>\n" +
    "    </div>\n" +
    "</footer>\n";

const ribbonGradientNew = 
    "<defs>\n" +
    "    <linearGradient id=\"ribbon-gradient\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n" +
    "        <stop offset=\"0%\" stop-color=\"#fde047\" stop-opacity=\"1\" />\n" +
    "        <stop offset=\"25%\" stop-color=\"#eab308\" stop-opacity=\"1\" />\n" +
    "        <stop offset=\"50%\" stop-color=\"#ca8a04\" stop-opacity=\"1\" />\n" +
    "        <stop offset=\"75%\" stop-color=\"#eab308\" stop-opacity=\"1\" />\n" +
    "        <stop offset=\"100%\" stop-color=\"#fde047\" stop-opacity=\"1\" />\n" +
    "    </linearGradient>\n" +
    "</defs>";

const dir = path.join(__dirname);

files.forEach(file => {
    const filePath = path.join(dir, file);
    if (!fs.existsSync(filePath)) {
        console.log("File " + file + " does not exist. Skipping.");
        return;
    }

    let content = fs.readFileSync(filePath, 'utf8');

    // Fix FOUC
    if (!content.includes('<link rel="stylesheet" href="/src/style.css">')) {
        content = content.replace('</head>', '    <link rel="stylesheet" href="/src/style.css">\n</head>');
    }

    // Replace Topbar
    content = content.replace(/<!-- TOPBAR -->[\s\S]*?<\/nav>\s*(?=<!-- NAVBAR)/g, topbarHtml + '\n');
    content = content.replace(/<nav id="topbar" class="topbar">[\s\S]*?<\/nav>\s*(?=<nav id="navbar"|<!-- Navigation -->|<!-- NAVBAR -->)/g, topbarHtml.replace('<!-- TOPBAR -->\n', '') + '\n');

    // Replace Navbar
    content = content.replace(/<!-- (?:NAVBAR|Navigation) -->[\s\S]*?<nav id="navbar" class="navbar">[\s\S]*?<\/nav>\s*(?=<!--)/g, navbarHtml + '\n');

    // Replace Footer
    content = content.replace(/<!-- Footer -->[\s\S]*?<footer class="footer relative z-10">[\s\S]*?<\/footer>\s*(?=<script|<\/body>)/g, footerHtml + '\n');

    // Replace Ribbon Gradient
    content = content.replace(/<defs>\s*<linearGradient id="ribbon-gradient"[\s\S]*?<\/defs>/g, ribbonGradientNew.trim());
    
    // Check if index.html topbar replacement failed and do it manually
    if (file === 'index.html' && !content.includes(topbarHtml.trim())) {
        content = content.replace(/<nav id="topbar" class="topbar">[\s\S]*?<\/nav>/, topbarHtml.trim());
        content = content.replace(/<nav id="navbar" class="navbar">[\s\S]*?<\/nav>/, navbarHtml.replace('<!-- NAVBAR -->\n', '').trim());
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log("Processed " + file);
});
