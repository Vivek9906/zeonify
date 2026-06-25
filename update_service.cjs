const fs = require('fs');

let html = fs.readFileSync('service-detail.html', 'utf8');

// 1. Update the inline script to include features
const newScript = `
    <!-- Simple script to parse URL params and update content -->
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const params = new URLSearchParams(window.location.search);
            const serviceId = params.get('id');

            const services = {
                'brand': {
                    title: 'Brand Strategy',
                    desc: 'We build brands that stand for something.',
                    content: 'Our brand strategy process digs deep into your values, audience, and market position to create an identity that resonates and endures. We define your voice, visual system, and long-term roadmap.',
                    icon: '⚡',
                    features: ['Audience & Competitor Research', 'Brand Positioning & Voice', 'Visual Identity System', 'Long-term Brand Roadmap']
                },
                'social': {
                    title: 'Social Media Marketing',
                    desc: 'Turning followers into community.',
                    content: 'We manage your social presence across all platforms, creating engaging content, managing community interactions, and driving organic growth through strategic calendar planning.',
                    icon: '📱',
                    features: ['Multi-platform Management', 'Content Creation & Curation', 'Community Engagement', 'Monthly Analytics Reporting']
                },
                'performance': {
                    title: 'Performance Marketing',
                    desc: 'Maximize your ROAS.',
                    content: 'Data-driven paid advertising campaigns on Google, Meta, and LinkedIn. We constantly A/B test creatives and optimize bidding strategies to lower your CAC and increase conversions.',
                    icon: '📈',
                    features: ['Google & Meta Ads Management', 'A/B Creative Testing', 'Conversion Rate Optimization', 'Real-time ROI Tracking']
                },
                'seo': {
                    title: 'SEO & Content',
                    desc: 'Organic growth that lasts.',
                    content: 'Comprehensive technical SEO audits, keyword research, and high-quality content production that creates long-term value and sustainable traffic growth without ad spend.',
                    icon: '🔍',
                    features: ['Technical SEO Audits', 'Keyword Strategy', 'High-quality Content Production', 'Backlink Building']
                },
                'web': {
                    title: 'Website Development',
                    desc: 'Fast, secure, and converting.',
                    content: 'We build custom websites using modern technologies like React, Tailwind, and Node.js. Our sites are optimized for speed, SEO, and conversion, ensuring your digital storefront works as hard as you do.',
                    icon: '💻',
                    features: ['Custom UI/UX Design', 'Modern Tech Stack (React/Next.js)', 'SEO & Speed Optimization', 'E-commerce Integration']
                },
                'video': {
                    title: 'Video Production',
                    desc: 'Storytelling through motion.',
                    content: 'From 15-second social shorts to full-length brand documentaries. Our production team handles scripting, shooting, editing, and motion graphics to tell your story visually.',
                    icon: '🎥',
                    features: ['Concept & Scripting', 'Cinematic Shooting', 'Video Editing & VFX', 'Social Media Formatting']
                }
            };

            const data = services[serviceId];
            if (data) {
                document.getElementById('service-title').innerText = data.title;
                document.getElementById('service-desc').innerText = data.desc;
                document.getElementById('service-content').innerText = data.content;
                document.getElementById('service-icon').innerText = data.icon;
                
                const featuresList = document.getElementById('service-features');
                featuresList.innerHTML = '';
                data.features.forEach(f => {
                    const li = document.createElement('li');
                    li.innerText = f;
                    featuresList.appendChild(li);
                });
            } else {
                document.getElementById('service-title').innerText = 'Service Not Found';
                document.getElementById('service-content').innerText = 'Please select a valid service from our homepage.';
            }
        });
    </script>
`;

html = html.replace(/<!-- Simple script[\s\S]*?<\/script>/, newScript);

// 2. Update the page content layout
const layoutReplacement = `
    <!-- PAGE CONTENT -->
    <section class="section-py relative z-10" style="padding-top: 10rem;">
      <div class="container">
        
        <div class="text-center mb-16 fade-up">
            <div class="service-icon-sm">
                <span id="service-icon">✨</span>
            </div>
            <h1 id="service-title" class="text-4xl md:text-5xl font-bold mt-6 text-gradient">Service Name</h1>
            <p id="service-desc" class="service-tagline">Service Tagline</p>
        </div>

        <div class="service-grid">
            
            <!-- Left: Description & Features -->
            <div class="service-card lift-card fade-up">
                <h2 class="text-2xl font-bold mb-4">Overview</h2>
                <p id="service-content" class="text-gray-400 leading-relaxed mb-8" style="font-size: 1.05rem;">
                    Content goes here...
                </p>

                <div style="height: 1px; background: rgba(255,255,255,0.06); margin: 32px 0;"></div>

                <h2 class="text-xl font-bold mb-4">What's Included</h2>
                <ul id="service-features" class="service-features">
                    <!-- JS Injected -->
                </ul>
            </div>

            <!-- Right: Sticky CTA -->
            <div class="fade-up" style="transition-delay: 0.1s;">
                <div class="service-cta-card glow-hover">
                    <div class="cta-eyebrow">Start Growing</div>
                    <h3 class="mb-6">Ready to dominate your market?</h3>
                    <p class="text-gray-400 text-sm mb-8">Schedule a free 30-minute discovery call to discuss your goals and see if we're a fit.</p>
                    <a href="contact.html" class="btn-primary" style="display: block; text-align: center; width: 100%; border-radius: 12px; font-size: 14px;">Book a Strategy Call</a>
                </div>
            </div>

        </div>
      </div>
    </section>
`;

html = html.replace(/<section class="section-py relative z-10 overflow-hidden"[\s\S]*?<\/section>/, layoutReplacement);

fs.writeFileSync('service-detail.html', html);
console.log('Updated service-detail.html successfully.');
