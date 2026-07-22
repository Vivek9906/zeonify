const fs = require('fs');
const path = require('path');

const globalsPath = path.join(__dirname, 'update_globals.cjs');
let globalsContent = fs.readFileSync(globalsPath, 'utf8');

// Ensure lucide script is in footerHTML
if (!globalsContent.includes('unpkg.com/lucide')) {
    globalsContent = globalsContent.replace('</footer>', `    <script src="https://unpkg.com/lucide@latest"></script>\n</footer>`);
    fs.writeFileSync(globalsPath, globalsContent, 'utf8');
    console.log('Added lucide script to update_globals.cjs');
}

const stylePath = path.join(__dirname, 'src', 'style.css');
let styleContent = fs.readFileSync(stylePath, 'utf8');

if (!styleContent.includes('.btn-cta, .btn-primary, .btn-glass, .btn-secondary')) {
    const buttonFixCss = `

/* Comprehensive Button Alignment Fixes */
.btn-cta, .btn-primary, .btn-glass, .btn-secondary, .btn-submit, .btn-submit-contact, .btn-apply, .btn-ghost, .link-action {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 8px !important;
    vertical-align: middle !important;
}
.btn-cta span, .btn-primary span, .btn-glass span, .btn-secondary span, .btn-submit span, .btn-submit-contact span, .btn-apply span, .btn-ghost span, .link-action span {
    display: inline-flex !important;
    align-items: center !important;
}
.btn-cta svg, .btn-primary svg, .btn-glass svg, .btn-secondary svg, .btn-submit svg, .btn-submit-contact svg, .btn-apply svg, .btn-ghost svg, .link-action svg,
.btn-cta i, .btn-primary i, .btn-glass i, .btn-secondary i, .btn-submit i, .btn-submit-contact i, .btn-apply i, .btn-ghost i, .link-action i {
    display: block !important;
}
`;
    styleContent += buttonFixCss;
    fs.writeFileSync(stylePath, styleContent, 'utf8');
    console.log('Added button alignment fixes to style.css');
}

