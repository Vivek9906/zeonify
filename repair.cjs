const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src', 'style.css');
let content = fs.readFileSync(cssPath, 'utf8');

const regex = /\.input-field\s*\{\s*width:\s*100%;\s*background:\s*rgba\(255,\s*255,\s*255,\s*0\.05\);\s*border:\s*1px\s*solid\s*rgba\(255,\s*255,\s*255,\s*0\.1\);\s*border-radius:\s*0\.5rem;\s*padding:\s*0\.75rem\s*1rem;\s*color:\s*white;\s*font-size:\s*0\.875rem;\s*\}([\s\S]*?)\.brands-marquee::after\s*\{/m;

const replacement = `.input-field {
    width: 100%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5rem;
    padding: 0.75rem 1rem;
    color: white;
    font-size: 0.875rem;
}

select.input-field option {
    background-color: var(--color-dark-bg);
    color: white;
}

.btn-submit {
    width: 100%;
    background: white;
    color: black;
    font-weight: 700;
    padding: 0.75rem;
    border-radius: 0.5rem;
    margin-top: 0.75rem;
    cursor: pointer;
    border: none;
}

.btn-submit:hover {
    background: #e5e7eb;
}

/* Effects */

.spotlight-card {
    position: relative;
    overflow: hidden;
}

.spotlight-card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.06), transparent 40%);
    opacity: 0;
    transition: opacity 0.5s;
    pointer-events: none;
    z-index: 1;
}

.spotlight-card:hover::before {
    opacity: 1;
}

.glass {
    background: var(--bg-glass);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-glass);
}

/* Marquee Animation */
.brands-marquee {
    display: flex;
    overflow: hidden;
    white-space: nowrap;
    position: relative;
    width: 100%;
}

.brands-marquee::before, .brands-marquee::after {
    content: "";
    position: absolute;
    top: 0;
    width: 100px;
    height: 100%;
    z-index: 2;
}

.brands-marquee::before {
    left: 0;
    background: linear-gradient(to right, var(--color-dark-bg), transparent);
}

.brands-marquee::after {`;

content = content.replace(regex, replacement);

fs.writeFileSync(cssPath, content, 'utf8');
console.log('Fixed style.css!');
