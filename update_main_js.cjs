const fs = require('fs');

let js = fs.readFileSync('src/main.js', 'utf8');

// Remove the ribbon animation code
js = js.replace(/\/\/ Ribbon Drawing Animation[\s\S]*?(?=\}\);)/, 
`// NEW ANIMATIONS - Fade Up
  const fadeEls = document.querySelectorAll('.fade-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { 
      if(e.isIntersecting) {
        e.target.classList.add('visible');
        // Optional: unobserve after animating once
        // fadeObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => fadeObserver.observe(el));

  // NEW ANIMATIONS - Stat Counters
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    if(isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = target / 60; // Assumes 60fps, 1 second duration
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { 
      if(e.isIntersecting) {
        animateCounter(e.target); 
        statObserver.unobserve(e.target); // Run once
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => statObserver.observe(el));
  
  `);

fs.writeFileSync('src/main.js', js);
console.log('Updated main.js successfully.');
