const fs = require('fs');

let html = fs.readFileSync('work.html', 'utf8');

const replacement = `
<!-- PAGE CONTENT -->
<section class="section-py relative z-10 fade-up" style="padding-top: 10rem;">
    <div class="container">

        <div class="text-center" style="margin-bottom: 5rem;">
            <span class="eyebrow-tag">Portfolio</span>
            <h1 class="text-5xl font-bold mb-6 mt-4 text-gradient">Recent Work</h1>
            <p class="text-xl text-gray-400">Transforming brands through digital excellence.</p>
        </div>
        
        <!-- Portfolio Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8" style="margin-bottom: 5rem;">
            
            <!-- Case Study 1 -->
            <a href="#" class="project-card lift-card fade-up">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" alt="Fintech Scale Dashboard" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style="aspect-ratio: 4/3;">
                <div class="project-overlay">
                    <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                        <h3 class="text-2xl font-bold text-white">Fintech Scale</h3>
                        <span style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem; background: rgba(0,0,0,0.5);">+220% Leads</span>
                    </div>
                    <p class="text-gray-400 text-sm" style="margin-bottom: 0.5rem;">Performance Marketing • Lead Gen</p>
                    <p class="text-gray-300 text-sm">Scaled a fintech startup's user acquisition through targeted LinkedIn and Google Ads campaigns.</p>
                </div>
            </a>

            <!-- Case Study 2 -->
            <a href="#" class="project-card lift-card fade-up">
                <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" alt="Fashion Brand" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style="aspect-ratio: 4/3;">
                <div class="project-overlay">
                    <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                        <h3 class="text-2xl font-bold text-white">Fashion Brand</h3>
                        <span style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem; background: rgba(0,0,0,0.5);">5M+ Views</span>
                    </div>
                    <p class="text-gray-400 text-sm" style="margin-bottom: 0.5rem;">Social Media • Video Production</p>
                    <p class="text-gray-300 text-sm">Viral reels campaign that re-launched a legacy fashion brand to Gen Z audiences.</p>
                </div>
            </a>

            <!-- Case Study 3 -->
            <a href="#" class="project-card lift-card fade-up">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" alt="SaaS Dashboard" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style="aspect-ratio: 4/3;">
                <div class="project-overlay">
                    <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                        <h3 class="text-2xl font-bold text-white">SaaS Dashboard</h3>
                        <span style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem; background: rgba(0,0,0,0.5);">40% Conv.</span>
                    </div>
                    <p class="text-gray-400 text-sm" style="margin-bottom: 0.5rem;">Web Dev • UI/UX</p>
                    <p class="text-gray-300 text-sm">Complete UI overhaul for a B2B SaaS platform focusing on user retention and ease of use.</p>
                </div>
            </a>

        </div>

    </div>
</section>
`;

html = html.replace(/<!-- PAGE CONTENT -->[\s\S]*?(?=<!-- Footer -->)/, replacement);

fs.writeFileSync('work.html', html);
console.log('Updated work.html successfully.');
