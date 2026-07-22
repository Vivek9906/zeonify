const fs = require('fs');
const path = require('path');

const newLoader = `    <div id="page-loader" class="fixed w-full h-full z-[9999] flex flex-col items-center justify-center transition-opacity duration-500" style="background-color: var(--color-dark-bg); top: 0; left: 0;">
        <svg id="mainSVG" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMinYMid slice" style="width: 400px; height: 300px; visibility: hidden;">
            <g id="ribbon" fill="none" stroke-width="6">
              <path d="M130,302.94h65c50,0,50-17.91,100-17.91s50,17.91,100,17.91h65" style="mix-blend-mode: screen;" />
              <path d="M130,296.94h65c50,0,51.75,18.16,101.75,18.16s48.25-18.16,98.25-18.16h65" style="mix-blend-mode: screen;" />
              <path d="M130,308.94h65c50,0,53.41-12,103.41-12s46.59,12,96.59,12h65" style="mix-blend-mode: screen;" />
              <path d="M130,315.1h65c50,0,50-45.9,100-45.9s50,45.9,100,45.9h65" style="mix-blend-mode: screen;" />
              <path d="M130,291.03h65c50,0,50.82,11.91,100.82,11.91s49.18-11.91,99.18-11.91h65" style="mix-blend-mode: screen;" />
              <path d="M130,285.03h65c50,0,50,45.78,100,45.78s50-45.78,100-45.78h65" style="mix-blend-mode: screen;" />
            </g>
        </svg>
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
    let colorArray = ['#0EA5E9', '#38bdf8', '#8B5CF6', '#a78bfa', '#14B8A6', '#34d399'];
    let allRibbons = gsap.utils.toArray('#ribbon path');
    let ribbonEase = CustomEase.create("custom", "M0,0 C0.2,0 0.327,0.248 0.46,0.454 0.605,0.68 0.704,1 1,1 ");

    gsap.set('#mainSVG', { visibility: 'visible' });
    gsap.set(allRibbons, { stroke: gsap.utils.wrap(colorArray) });

    let tl = gsap.timeline({repeat: -1});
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
    }, 0);
  })();
</script>
`;

function processFile(filePath) {
    if (filePath.endsWith('index.html')) return;

    let content = fs.readFileSync(filePath, 'utf8');

    // Remove old loader if it matches the pattern
    const loaderRegex = /<div id="page-loader"[\s\S]*?Zeonify Global[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*(?:<!--[\s\S]*?-->)?/;
    
    // Actually just use exact replacement of the div
    const loaderRegexBetter = /<div id="page-loader" class="fixed w-full h-full z-\[9999\] flex flex-col items-center justify-center transition-opacity duration-500" style="background-color: var\(--color-dark-bg\); top: 0; left: 0;">[\s\S]*?Zeonify Global[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;

    if (loaderRegexBetter.test(content)) {
        content = content.replace(loaderRegexBetter, newLoader);
        console.log("Replaced loader in", filePath);
    } else {
        // Fallback simple replacement if formatting differed
        const fallbackRegex = /<!-- PAGE LOADER.*?-->\s*<div id="page-loader"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;
        if (fallbackRegex.test(content)) {
            content = content.replace(fallbackRegex, "<!-- PAGE LOADER -->\n" + newLoader);
            console.log("Replaced loader (fallback) in", filePath);
        } else {
            console.log("Loader not found in", filePath);
        }
    }

    if (!content.includes('CodePen Animation Scripts')) {
        let hasMainJs = /(<script type="module" src="(?:\.\.\/)?\/src\/main\.js"><\/script>)/.test(content);
        if (hasMainJs) {
            content = content.replace(/(<script type="module" src="(?:\.\.\/)?\/src\/main\.js"><\/script>)/, scriptBlock + '\n$1');
        } else {
            content = content.replace(/<\/body>/, scriptBlock + '\n</body>');
        }
        console.log("Added scripts to", filePath);
    }

    fs.writeFileSync(filePath, content, 'utf8');
}

function walkDir(dir) {
    fs.readdirSync(dir).forEach(file => {
        let fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else if (fullPath.endsWith('.html')) {
            processFile(fullPath);
        }
    });
}

walkDir(path.join(__dirname, 'pages'));
