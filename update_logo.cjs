const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

let filesUpdated = 0;

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace header logo
    content = content.replace(
        /<img src="\/Your_paragraph_text__1_-removebg-preview\.png" alt="Zeonify Logo">/g, 
        '<img src="/new_logo.png" alt="Zeonify Logo" class="logo-white-bg">'
    );
    
    // Replace footer logo (handle single or double quotes, varied spacing)
    // The exact string was: <img src="/footer_logo.png" alt="Zeonify" style="width: 8rem; filter: brightness(0) invert(1);">
    content = content.replace(
        /<img\s+src="\/footer_logo\.png"\s+alt="Zeonify"\s+style="width:\s*8rem;\s*filter:\s*brightness\(0\)\s*invert\(1\);"\s*>/g,
        '<img src="/new_logo.png" alt="Zeonify" style="width: 8rem;" class="logo-white-bg">'
    );

    // General fallback for footer logo if it doesn't match the exact style string
    content = content.replace(
        /<img src="\/footer_logo\.png"([^>]*)>/g,
        (match, p1) => {
            if (p1.includes('brightness(0)')) {
                // remove filter
                let newP1 = p1.replace(/filter:\s*brightness\(0\)\s*invert\(1\);?/g, '');
                // Ensure class is added
                return `<img src="/new_logo.png"${newP1} class="logo-white-bg">`;
            }
            return `<img src="/new_logo.png"${p1} class="logo-white-bg">`;
        }
    );

    fs.writeFileSync(filePath, content, 'utf8');
    filesUpdated++;
});

// Update CSS
const cssPath = path.join(dir, 'src', 'style.css');
if (fs.existsSync(cssPath)) {
    let cssContent = fs.readFileSync(cssPath, 'utf8');
    if (!cssContent.includes('.logo-white-bg')) {
        cssContent += '\n\n.logo-white-bg {\n  background-color: white;\n  border-radius: 50%;\n  padding: 4px;\n  box-shadow: 0 0 15px rgba(255, 255, 255, 0.15);\n}\n';
        fs.writeFileSync(cssPath, cssContent, 'utf8');
    }
}

console.log(`Successfully updated ${filesUpdated} HTML files and CSS.`);
