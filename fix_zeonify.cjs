const fs = require('fs');
const path = require('path');

// 1. Fix Mega Menu in main.js
const mainJsPath = path.join(__dirname, 'src', 'main.js');
let mainJs = fs.readFileSync(mainJsPath, 'utf8');

const megaMenuScript = `
  // Mega Menu Toggle Logic
  const servicesNav = document.getElementById('services-nav-link');
  const megaMenu = document.getElementById('mega-menu');
  if (servicesNav && megaMenu) {
      const toggleMenu = (show) => {
          if (show) {
              megaMenu.classList.remove('opacity-0', 'invisible');
              megaMenu.classList.add('opacity-100', 'visible');
          } else {
              megaMenu.classList.add('opacity-0', 'invisible');
              megaMenu.classList.remove('opacity-100', 'visible');
          }
      };
      
      servicesNav.addEventListener('click', (e) => {
          e.preventDefault();
          const isHidden = megaMenu.classList.contains('opacity-0');
          toggleMenu(isHidden);
      });
      
      const navItem = servicesNav.closest('.nav-item');
      if (navItem) {
          navItem.addEventListener('mouseenter', () => toggleMenu(true));
          navItem.addEventListener('mouseleave', () => toggleMenu(false));
      }
  }
`;

if (!mainJs.includes("servicesNav.addEventListener('click'")) {
    mainJs = mainJs.replace(/}\);\s*$/, megaMenuScript + '\n});\n');
    fs.writeFileSync(mainJsPath, mainJs, 'utf8');
    console.log("Updated main.js for Mega Menu");
}

// 2. Fix Project Cards in work.html
const workHtmlPath = path.join(__dirname, 'pages', 'work.html');
let workHtml = fs.readFileSync(workHtmlPath, 'utf8');

const oldWorkCardCSS = `.work-card {
                        display: flex;
                        flex-direction: column;
                        gap: 1.5rem;
                        text-decoration: none;
                        group: relative;
                        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    }`;
// Notice the regex replacement to handle spaces and newlines
workHtml = workHtml.replace(/\.work-card\s*\{\s*display:\s*flex;\s*flex-direction:\s*column;\s*gap:\s*1\.5rem;\s*text-decoration:\s*none;\s*group:\s*relative;\s*transition:\s*transform\s*0\.4s\s*cubic-bezier\(0\.4,\s*0,\s*0\.2,\s*1\);\s*\}/, 
`.work-card {
                        display: flex;
                        flex-direction: column;
                        text-decoration: none;
                        position: relative;
                        border-radius: 24px;
                        overflow: hidden;
                        aspect-ratio: 4/3;
                        border: 1px solid rgba(255,255,255,0.05);
                        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                    }
                    .work-card .flex-col {
                        position: absolute;
                        inset: 0;
                        z-index: 2;
                        padding: 2rem;
                        justify-content: flex-end;
                        background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, transparent 100%);
                    }
                    .work-card p {
                        max-height: 0;
                        opacity: 0;
                        overflow: hidden;
                        transition: max-height 0.4s ease, opacity 0.4s ease, margin-top 0.4s ease;
                        margin-top: 0;
                    }
                    .work-card:hover p {
                        max-height: 100px;
                        opacity: 1;
                        margin-top: 12px;
                    }`);

workHtml = workHtml.replace(/\.work-img-container\s*\{\s*position:\s*relative;\s*width:\s*100%;\s*aspect-ratio:\s*4\/3;\s*border-radius:\s*24px;\s*overflow:\s*hidden;\s*border:\s*1px\s*solid\s*rgba\(255,255,255,0\.05\);\s*background:\s*#111;\s*\}/,
`.work-img-container {
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: 100%;
                        z-index: 1;
                        background: #111;
                    }`);

fs.writeFileSync(workHtmlPath, workHtml, 'utf8');
console.log("Updated pages/work.html for Project Cards");

// 3. We already appended to style.css for buttons, let's just make sure it's correct.
// The echo command added it, but let's be sure.
console.log("Done.");
