const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The faulty replace_file_content deleted from <div class="container"> down to <div class="spotlight-card...
// and replaced it with just:
/*
                <p class="text-gray-400" style="margin-top: 1rem; max-width: 42rem; margin-left: auto; margin-right: auto;">Comprehensive solutions designed
                    for scalable growth.</p>
            </div>
                    onclick="window.location.href='service-detail.html?id=brand'" style="cursor: pointer;">
*/

// Let's find what's there now.
const matchStr = `                <p class="text-gray-400" style="margin-top: 1rem; max-width: 42rem; margin-left: auto; margin-right: auto;">Comprehensive solutions designed
                    for scalable growth.</p>
            </div>`;

const restoreTo = `        <div class="container">
            <div class="text-center" style="margin-bottom: 5rem;">
                <h2 class="section-title">Our Core Services</h2>
                <div
                    style="width: 5rem; height: 0.25rem; background-color: var(--color-brand-primary); border-radius: 9999px; margin: 0 auto;">
                </div>
                <p class="text-gray-400" style="margin-top: 1rem; max-width: 42rem; margin-left: auto; margin-right: auto;">Comprehensive solutions designed
                    for scalable growth.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- 1. Brand Strategy -->
                <div class="spotlight-card glass-card group lift-card fade-up"`;

html = html.replace(matchStr, restoreTo);
fs.writeFileSync('index.html', html);
console.log('Restored index.html');
