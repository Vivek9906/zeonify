const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The current broken part looks like this:
/*
            <!-- CTAs -->
            <div class="flex flex-col md:flex-row gap-4 justify-center">
                <a href="contact.html" class="btn-primary" style="animation: shimmer 3s infinite linear; background: linear-gradient(90deg, #00C2FF, #0EA5E9, #00C2FF); background-size: 200% 100%;">
                    Start Your Project
                </a>

                <a href="work.html" class="btn-glass group">
                    <span>View Our Work</span>
                    <span style="transition: transform 0.2s;" class="group-hover:translate-x-1">→</span>
                </a>
            </div>
                    <p class="card-desc">Position your brand to lead the market with clear identity and purpose.</p>
                    <span class="link-action">View Details →</span>
                </div>

                <!-- 2. Social Media -->
*/

const brokenRegex = /<!-- CTAs -->[\s\S]*?(?=<!-- 2\. Social Media -->)/;

const fixedContent = `<!-- CTAs -->
            <div class="flex flex-col md:flex-row gap-4 justify-center">
                <a href="contact.html" class="btn-primary" style="animation: shimmer 3s infinite linear; background: linear-gradient(90deg, #00C2FF, #0EA5E9, #00C2FF); background-size: 200% 100%;">
                    Start Your Project
                </a>

                <a href="work.html" class="btn-glass group">
                    <span>View Our Work</span>
                    <span style="transition: transform 0.2s;" class="group-hover:translate-x-1">→</span>
                </a>
            </div>

        </div>
    </section>

    <!-- About & Services Preview -->
    <section id="features" class="section-py relative z-10" style="scroll-margin-top: 6rem;">
        <div class="container">
            <div class="text-center" style="margin-bottom: 5rem;">
                <h2 class="section-title">Our Core Services</h2>
                <div
                    style="width: 5rem; height: 0.25rem; background-color: var(--color-brand-primary); border-radius: 9999px; margin: 0 auto;">
                </div>
                <p class="section-subtitle" style="margin-top: 1rem; max-width: 42rem; margin-left: auto; margin-right: auto;">Comprehensive solutions designed
                    for scalable growth.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- 1. Brand Strategy -->
                <div class="spotlight-card glass-card group lift-card fade-up"
                    onclick="window.location.href='service-detail.html?id=brand'" style="cursor: pointer;">
                    <div class="icon-box">
                        <span>⚡</span>
                    </div>
                    <h3 class="card-title">Brand Strategy</h3>
                    <p class="card-desc">Position your brand to lead the market with clear identity and purpose.</p>
                    <span class="link-action">View Details →</span>
                </div>

                `;

html = html.replace(brokenRegex, fixedContent);
fs.writeFileSync('index.html', html);
console.log('Fixed index.html properly.');
