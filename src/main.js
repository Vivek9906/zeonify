
import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Initialize
document.addEventListener('DOMContentLoaded', () => {

  // Initial Load Animation (Hero)
  const heroTl = gsap.timeline();

  heroTl.from('#navbar', {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
  })
    .from('.hero-content > *', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-visual', {
      x: 50,
      opacity: 0,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=1');

  // Features Section
  gsap.utils.toArray('.feature-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.1,
      ease: 'power2.out'
    })
  });

  // How It Works Steps
  gsap.utils.toArray('.step-item').forEach((step, i) => {
    gsap.from(step.children, {
      scrollTrigger: {
        trigger: step,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    })
  });

  // Testimonials marquee (simple scroll-triggered fade in, marquee needs css or complex js, let's just fade in for now)
  gsap.from('.marquee-content', {
    scrollTrigger: {
      trigger: '.marquee-content',
      start: 'top 90%',
    },
    opacity: 0,
    y: 30,
    duration: 1
  });

  // Pricing Cards
  const pricingCards = document.querySelectorAll('#pricing .grid > div');
  gsap.from(pricingCards, {
    scrollTrigger: {
      trigger: '#pricing',
      start: 'top 75%',
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.7)'
  });

  // Services Page Animations
  if (document.querySelector('.grid .spotlight-card')) {
    const serviceCards = document.querySelectorAll('.grid .spotlight-card');
    gsap.from(serviceCards, {
      scrollTrigger: {
        trigger: '.grid',
        start: 'top 85%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });
  }



  // Spotlight Effect (Existing)
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // NEW ANIMATIONS - Fade Up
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
  

});

// Fallback trigger for fade-ups
setTimeout(() => {
  document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
}, 800);
