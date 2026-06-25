const fs = require('fs');

let workHtml = fs.readFileSync('work.html', 'utf8');

const workFix = `            <!-- Portfolio Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8" style="margin-bottom: 5rem;">
                <!-- Case Study 1 -->
                <div class="glass-card group" style="cursor: pointer; padding: 1rem;">
                    <div
                        style="aspect-ratio: 16/9; background: #1f2937; border-radius: 0.75rem; margin-bottom: 1.5rem; position: relative; overflow: hidden;">
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" alt="Fintech Scale Dashboard" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    </div>
                    <div style="padding: 0 0.5rem 0.5rem;">
                        <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                            <h3 class="text-2xl font-bold">Fintech Scale</h3>
                            <span
                                style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">+220%
                                Leads</span>
                        </div>
                        <p class="text-gray-400 text-sm" style="margin-bottom: 1rem;">Performance Marketing • Lead Gen
                        </p>
                        <p class="text-gray-300">Scaled a fintech startup's user acquisition through targeted LinkedIn
                            and Google Ads campaigns.</p>
                    </div>
                </div>

                <!-- Case Study 2 -->
                <div class="glass-card group" style="cursor: pointer; padding: 1rem;">
                    <div
                        style="aspect-ratio: 16/9; background: #1f2937; border-radius: 0.75rem; margin-bottom: 1.5rem; position: relative; overflow: hidden;">
                        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000" alt="Fashion Brand Reel Thumbnail" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    </div>
                    <div style="padding: 0 0.5rem 0.5rem;">
                        <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                            <h3 class="text-2xl font-bold">Fashion Brand</h3>
                            <span
                                style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">5M+
                                Views</span>
                        </div>
                        <p class="text-gray-400 text-sm" style="margin-bottom: 1rem;">Social Media • Video Production
                        </p>
                        <p class="text-gray-300">Viral reels campaign that re-launched a legacy fashion brand to Gen Z
                            audiences.</p>
                    </div>
                </div>

                <!-- Case Study 3 -->
                <div class="glass-card group" style="cursor: pointer; padding: 1rem;">
                    <div
                        style="aspect-ratio: 16/9; background: #1f2937; border-radius: 0.75rem; margin-bottom: 1.5rem; position: relative; overflow: hidden;">
                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" alt="SaaS Dashboard Preview" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    </div>
                    <div style="padding: 0 0.5rem 0.5rem;">
                        <div class="flex justify-between items-start" style="margin-bottom: 0.5rem;">
                            <h3 class="text-2xl font-bold">SaaS Dashboard</h3>
                            <span
                                style="color: #4ade80; font-family: monospace; font-size: 0.875rem; text-transform: uppercase; border: 1px solid rgba(74,222,128,0.3); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">40%
                                Conv. Rate</span>
                        </div>
                        <p class="text-gray-400 text-sm" style="margin-bottom: 1rem;">Web Dev • UI/UX</p>
                        <p class="text-gray-300">Complete UI overhaul for a B2B SaaS platform focusing on user retention
                            and ease of use.</p>
                    </div>
                </div>
            </div>`;

workHtml = workHtml.replace(/<div class="text-center" style="margin-bottom: 5rem;">[\s\S]*?<h1 class="text-5xl font-bold mb-6">Recent Work<\/h1>[\s\S]*?<p class="text-xl text-gray-400">Transforming brands through digital excellence\.<\/p>[\s\S]*?<\/div>[\s\S]*?(?=<\/div>[\s\S]*?<\/section>[\s\S]*?<!-- Footer -->)/, 
`<div class="text-center" style="margin-bottom: 5rem;">
                <h1 class="text-5xl font-bold mb-6">Recent Work</h1>
                <p class="text-xl text-gray-400">Transforming brands through digital excellence.</p>
            </div>
` + workFix);

fs.writeFileSync('work.html', workHtml);
console.log("Fixed work.html!");
