const fs = require('fs');

const servicesList = [
  "website-development", "web-app-development", "ecommerce-development", "cms-development", 
  "api-integration", "ui-ux-design", "graphic-design", "branding-identity", "motion-graphics",
  "seo-optimization", "local-seo", "technical-seo", "social-media-marketing", "social-media-management",
  "ppc-management", "content-marketing", "email-marketing", "conversion-rate-optimization", 
  "marketing-automation", "data-analytics", "business-intelligence", "digital-strategy", 
  "brand-consulting", "performance-marketing"
];

function formatTitle(slug) {
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

const serviceContent = {};

servicesList.forEach(slug => {
    const title = formatTitle(slug);
    let desc, methodology, whyUs1, whyUs2, whyUs3, faq1, faq2;
    
    if (slug.includes('development') || slug.includes('api')) {
        desc = `We engineer highly scalable and secure ${title.toLowerCase()} solutions that power modern businesses. Our technical foundations ensure lightning-fast load times and seamless operations.`;
        methodology = `Our approach to ${title.toLowerCase()} combines cutting-edge tech stacks with robust architectural patterns to build systems that scale gracefully.`;
        whyUs1 = { title: "Technical Excellence", desc: "Our engineers are experts in modern frameworks and scalable cloud architectures." };
        whyUs2 = { title: "Security First", desc: "Rigorous testing and compliance standards are built into our CI/CD pipelines." };
        whyUs3 = { title: "Future-Proofed", desc: "We build with modularity in mind, ensuring your software can adapt to future needs." };
        faq1 = { q: `What technologies do you use for ${title}?`, a: "We utilize modern stacks like React, Next.js, Node.js, and serverless architectures tailored to your specific requirements." };
        faq2 = { q: "Do you provide ongoing support?", a: "Yes, we offer comprehensive SLA-backed maintenance and monitoring post-launch." };
    } else if (slug.includes('design') || slug.includes('branding') || slug.includes('graphics')) {
        desc = `We craft stunning, user-centric ${title.toLowerCase()} that captivates your audience and elevates your brand identity in a crowded market.`;
        methodology = `Our ${title.toLowerCase()} process is deeply rooted in user psychology and visual storytelling, ensuring every pixel serves a purpose.`;
        whyUs1 = { title: "Aesthetic Brilliance", desc: "Award-winning designers who understand modern visual trends." };
        whyUs2 = { title: "User-Centric", desc: "We design for the end-user, drastically reducing friction and increasing engagement." };
        whyUs3 = { title: "Brand Cohesion", desc: "Consistent visual language across all touchpoints." };
        faq1 = { q: `How many revisions are included in ${title}?`, a: "We typically include 3 rounds of major revisions to ensure the final output perfectly matches your vision." };
        faq2 = { q: "Do you provide the source files?", a: "Absolutely, all final deliverables include organized source files (Figma, AI, etc.)." };
    } else if (slug.includes('seo') || slug.includes('marketing') || slug.includes('optimization')) {
        desc = `We engineer data-driven ${title.toLowerCase()} campaigns designed to aggressively scale your traffic, outpace competitors, and deliver measurable ROI.`;
        methodology = `Our ${title.toLowerCase()} strategies rely on deep market research, competitive analysis, and relentless A/B testing.`;
        whyUs1 = { title: "ROI Obsessed", desc: "We don't care about vanity metrics. We care about leads, sales, and revenue." };
        whyUs2 = { title: "Data-Driven", desc: "Every campaign adjustment is backed by statistically significant data." };
        whyUs3 = { title: "Transparent Reporting", desc: "24/7 access to live dashboards showing your exact acquisition costs." };
        faq1 = { q: `How long until we see ROI from ${title}?`, a: "While initial traction can be seen in 30 days, substantial compounding ROI typically occurs between months 3-6." };
        faq2 = { q: "How is budget handled?", a: "We provide transparent budget allocation recommendations based on algorithmic learning phases." };
    } else {
        desc = `Transform your business with our elite ${title.toLowerCase()} services. We leverage industry insights to drive strategic growth and operational efficiency.`;
        methodology = `Our ${title.toLowerCase()} framework provides actionable roadmaps that bridge the gap between your current state and your ambitious goals.`;
        whyUs1 = { title: "Industry Veterans", desc: "Our strategists have decades of experience scaling enterprise companies." };
        whyUs2 = { title: "Actionable Insights", desc: "We provide execution-ready plans, not just high-level theory." };
        whyUs3 = { title: "Holistic Approach", desc: "We analyze your entire business ecosystem to find hidden leverage points." };
        faq1 = { q: `What is the typical engagement length for ${title}?`, a: "Strategic engagements usually begin with a 4-8 week deep dive, followed by ongoing advisory retainers." };
        faq2 = { q: "Who will I be working with?", a: "You will be partnered directly with senior strategists, never handed off to junior associates." };
    }

    serviceContent[slug] = { title, desc, methodology, whyUs: [whyUs1, whyUs2, whyUs3], faq: [faq1, faq2] };
});

fs.writeFileSync('service_data.json', JSON.stringify(serviceContent, null, 2));
console.log('Generated service_data.json');
