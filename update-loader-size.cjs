const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Enlarge the SVG
    const oldSvgTag = 'style="width: 400px; height: 300px; visibility: hidden;"';
    const newSvgTag = 'style="width: 600px; height: 450px; visibility: hidden;"';
    
    if (content.includes(oldSvgTag)) {
        content = content.replace(oldSvgTag, newSvgTag);
        modified = true;
    } else if (content.includes('style="width: 600px; height: 450px; visibility: hidden;"')) {
        // Already updated
    } else {
        // In case width/height was changed or spaced differently
        const svgRegex = /<svg id="mainSVG" [^>]*style="[^"]*width:\s*\d+px;\s*height:\s*\d+px;[^"]*"[^>]*>/;
        const match = content.match(svgRegex);
        if (match) {
            const replaced = match[0].replace(/width:\s*\d+px;\s*height:\s*\d+px;/, 'width: 600px; height: 450px;');
            content = content.replace(match[0], replaced);
            modified = true;
        }
    }

    // Update colors
    const oldColors = "let colorArray = ['#0EA5E9', '#38bdf8', '#8B5CF6', '#a78bfa', '#14B8A6', '#34d399'];";
    const newColors = "let colorArray = ['#0EA5E9', '#0EA5E9', '#8B5CF6', '#8B5CF6', '#14B8A6', '#14B8A6'];";

    if (content.includes(oldColors)) {
        content = content.replace(oldColors, newColors);
        modified = true;
    } else {
        // More robust regex
        const colorRegex = /let colorArray = \[[^\]]*\];/;
        if (colorRegex.test(content)) {
            content = content.replace(colorRegex, newColors);
            modified = true;
        }
    }

    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log("Updated", filePath);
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
            processFile(fullPath);
        }
    });
}

walkDir(path.join(__dirname));
