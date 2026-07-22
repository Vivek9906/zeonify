const fs = require('fs');
const path = require('path');

const mainJsPath = path.join(__dirname, 'src', 'main.js');
let content = fs.readFileSync(mainJsPath, 'utf8');

// The new logic to replace the old one
const replacement = `  const servicesNavLink = document.getElementById('services-nav-link');
  const megaMenu = document.getElementById('mega-menu');
  if (servicesNavLink && megaMenu) {
      const toggleMenu = (show) => {
          if (show) {
              megaMenu.classList.remove('opacity-0', 'invisible');
              megaMenu.classList.add('opacity-100', 'visible');
          } else {
              megaMenu.classList.add('opacity-0', 'invisible');
              megaMenu.classList.remove('opacity-100', 'visible');
          }
      };
      
      servicesNavLink.addEventListener('click', (e) => {
          e.preventDefault();
          const isHidden = megaMenu.classList.contains('opacity-0');
          toggleMenu(isHidden);
      });
      
      const navItem = servicesNavLink.closest('.nav-item');
      if (navItem) {
          navItem.addEventListener('mouseenter', () => toggleMenu(true));
          navItem.addEventListener('mouseleave', () => toggleMenu(false));
      }
      
      document.addEventListener('click', (e) => {
          if (!servicesNavLink.contains(e.target) && !megaMenu.contains(e.target)) {
              toggleMenu(false);
          }
      });
  }`;

// Use regex to replace the old block between "const servicesNavLink = ..." and the end of the if block
content = content.replace(/const servicesNavLink = document\.getElementById\('services-nav-link'\);[\s\S]*?megaMenu\.classList\.remove\('active'\);\s*}\s*}\);?\s*}/, replacement);

// Now remove the duplicate block I appended earlier
content = content.replace(/\/\/ Mega Menu Toggle Logic[\s\S]*?const navItem = servicesNav\.closest\('\.nav-item'\);[\s\S]*?}\s*}\);?\s*}/, '');
// It might end with just }
content = content.replace(/\/\/ Mega Menu Toggle Logic[\s\S]*?if\s*\(navItem\)\s*\{[\s\S]*?\}\s*\}/, '');

fs.writeFileSync(mainJsPath, content, 'utf8');
console.log("Fixed main.js duplicated variables.");
