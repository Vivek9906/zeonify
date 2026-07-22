const fs = require('fs');
const path = require('path');

const styleCssPath = path.join(__dirname, 'src', 'style.css');

// Read raw bytes
let rawBuffer = fs.readFileSync(styleCssPath);

// The bad append by powershell looks like null bytes interspersed.
// We can find the last valid UTF-8 character and strip everything after.
// Actually, it's easier to just read as utf8, strip the garbled text, and append again.
let content = fs.readFileSync(styleCssPath, 'utf8');

// The garbled text appears as '.\u0000b\u0000t\u0000n\u0000' etc.
const badIndex = content.indexOf('.\x00b\x00t\x00n\x00');
if (badIndex !== -1) {
    content = content.substring(0, badIndex);
}

// Ensure there is no trailing null bytes or weird characters
content = content.replace(/\0/g, '');

const cssAppend = `
.btn-cta, .btn-primary, .btn-glass, .btn-secondary, .btn-submit, .btn-submit-contact, .btn-apply, .btn-ghost, .link-action { 
    display: inline-flex; 
    align-items: center; 
    justify-content: center; 
    gap: 8px; 
}
`;

if (!content.includes('gap: 8px;') || !content.includes('.btn-apply')) {
    content += '\n' + cssAppend;
}

fs.writeFileSync(styleCssPath, content, 'utf8');
console.log("Fixed style.css encoding and appended button styles.");
