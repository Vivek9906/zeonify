const fs = require('fs');
const path = require('path');

const newLoaderHtml = `    <div id="page-loader" class="fixed w-full h-full z-[9999] flex flex-col items-center justify-center transition-opacity duration-500" style="background-color: var(--color-dark-bg); top: 0; left: 0;">
        <div style="position: relative; width: 100%; max-width: 800px; display: flex; justify-content: center; align-items: center;">
            <svg id="mainSVG" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMinYMid slice" style="width: 100%; max-width: 800px; height: auto; max-height: 70vh; visibility: hidden;">
                <g id="ribbon" fill="none" stroke-width="6">
                  <path d="M130,302.94h65c50,0,50-17.91,100-17.91s50,17.91,100,17.91h65" style="mix-blend-mode: screen;" />
                  <path d="M130,296.94h65c50,0,51.75,18.16,101.75,18.16s48.25-18.16,98.25-18.16h65" style="mix-blend-mode: screen;" />
                  <path d="M130,308.94h65c50,0,53.41-12,103.41-12s46.59,12,96.59,12h65" style="mix-blend-mode: screen;" />
                  <path d="M130,315.1h65c50,0,50-45.9,100-45.9s50,45.9,100,45.9h65" style="mix-blend-mode: screen;" />
                  <path d="M130,291.03h65c50,0,50.82,11.91,100.82,11.91s49.18-11.91,99.18-11.91h65" style="mix-blend-mode: screen;" />
                  <path d="M130,285.03h65c50,0,50,45.78,100,45.78s50-45.78,100-45.78h65" style="mix-blend-mode: screen;" />
                </g>
            </svg>
            <img id="loaderLogo" src="/new_logo.png" alt="Zeonify" style="position: absolute; width: 120px; height: 120px; object-fit: contain; opacity: 0; transform: scale(0.5); filter: drop-shadow(0 0 20px rgba(14,165,233,0.5));">
        </div>
    </div>`;

const scriptBlock = `
<!-- CodePen Animation Scripts -->
<script src="https://unpkg.com/gsap@3/dist/gsap.min.js"></script>
<script src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/16327/DrawSVGPlugin3.min.js"></script>
<script src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/16327/CustomEase3.min.js"></script>
<script>
  (function() {
    let mainSVG = document.querySelector('#mainSVG');
    if (!mainSVG) return;
    
    // Theme colors: Brand Primary (Sky 500), lighter Sky, Brand Secondary (Violet 500), lighter Violet, Brand Accent (Teal 500), lighter Teal
    let colorArray = ['#0EA5E9', '#0EA5E9', '#8B5CF6', '#8B5CF6', '#14B8A6', '#14B8A6'];
    let allRibbons = gsap.utils.toArray('#ribbon path');
    let ribbonEase = CustomEase.create("custom", "M0,0 C0.2,0 0.327,0.248 0.46,0.454 0.605,0.68 0.704,1 1,1 ");

    gsap.set('#mainSVG', { visibility: 'visible' });
    gsap.set(allRibbons, { stroke: gsap.utils.wrap(colorArray) });

    let tl = gsap.timeline({ repeat: 0 }); // Play once and then reveal logo
    
    // Ribbon Animation
    tl.fromTo(allRibbons, {
        drawSVG: gsap.utils.wrap(['100% 84%','100% 84%','100% 83.8%',  '100% 85%',  '100% 84%', '100% 85%'])
    }, {
        duration: 2,
        drawSVG: gsap.utils.wrap(['0% 16%', '0% 16%', '0% 16.2%', '0% 15%', '0% 16%', '0% 15%']),
        stagger: { each: 0.12 },
        ease: ribbonEase
    })
    .to('#ribbon', {
        duration: tl.recent().duration(),
        x: 276,
        ease: 'linear'
    }, 0)
    // Morph into Logo
    .to('#mainSVG', {
        duration: 0.6,
        scale: 0,
        opacity: 0,
        ease: 'power3.in'
    }, "-=0.2")
    .to('#loaderLogo', {
        duration: 0.8,
        scale: 1,
        opacity: 1,
        ease: 'elastic.out(1, 0.5)'
    }, "<0.2");
  })();
</script>
`;

function processHtmlFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace the loader div completely
    const loaderRegex = /<div id="page-loader"[\s\S]*?<\/svg>\s*<\/div>\s*<\/div>/;
    if (loaderRegex.test(content)) {
        content = content.replace(loaderRegex, newLoaderHtml);
    } else {
        // Try fallback regex if the structure changed slightly
        const fallbackRegex = /<div id="page-loader" class="fixed[\s\S]*?<\/svg>\s*<\/div>/;
        if (fallbackRegex.test(content)) {
            content = content.replace(fallbackRegex, newLoaderHtml);
        }
    }

    // Replace the old script block
    const oldScriptRegex = /<!-- CodePen Animation Scripts -->[\s\S]*?<\/script>\s*<\/script>/;
    if (oldScriptRegex.test(content)) {
        // Wait, there are 4 scripts. 
        const scriptBlockRegex = /<!-- CodePen Animation Scripts -->[\s\S]*?<\/script>\s*<script type="module"/;
        if (scriptBlockRegex.test(content)) {
            content = content.replace(/<!-- CodePen Animation Scripts -->[\s\S]*?(?=<script type="module")/, scriptBlock + '\n');
        }
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log("Updated HTML file:", filePath);
}

function processMainJs(mainJsPath) {
    let content = fs.readFileSync(mainJsPath, 'utf8');
    // Change delay from 2000 to 3000 to allow the logo reveal animation to finish
    if (content.includes('const delay = Math.max(0, 2000 - elapsed);')) {
        content = content.replace('const delay = Math.max(0, 2000 - elapsed);', 'const delay = Math.max(0, 3200 - elapsed);');
        fs.writeFileSync(mainJsPath, content, 'utf8');
        console.log("Updated main.js delay");
    }
}

function walkDir(dir) {
    fs.readdirSync(dir).forEach(file => {
        let fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (!fullPath.includes('node_modules') && !fullPath.includes('.git')) {
                walkDir(fullPath);
            }
        } else if (fullPath.endsWith('.html')) {
            processHtmlFile(fullPath);
        }
    });
}

walkDir(__dirname);
const mainJsPath = path.join(__dirname, 'src', 'main.js');
if (fs.existsSync(mainJsPath)) {
    processMainJs(mainJsPath);
}
