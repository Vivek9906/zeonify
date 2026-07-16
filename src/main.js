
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
  // Removed gsap animation here because .spotlight-card has .fade-up class
  // which conflicts and causes opacity to stick at 0. IntersectionObserver handles it.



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
  
  // --- ZEONIFY OVERHAUL: NEW JS --- //

  // Task 11: Loading Animation
  const loader = document.getElementById('page-loader');
  if (loader) {
    const hideLoader = () => {
      loader.classList.add('loader--hidden');
      setTimeout(() => loader.remove(), 500);
    };
    window.addEventListener('load', hideLoader);
    setTimeout(hideLoader, 1200);
  }

  // Task 8: Footer Scroll Animation + Nav Auto-Hide
  const footer = document.querySelector('.footer');
  const topbar = document.getElementById('topbar');
  const navbar = document.getElementById('navbar');
  if (footer && navbar) {
    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (topbar) topbar.classList.add('nav--hidden');
          navbar.classList.add('nav--hidden');
        } else {
          if (topbar) topbar.classList.remove('nav--hidden');
          navbar.classList.remove('nav--hidden');
        }
      });
    }, { threshold: 0.1 });
    footerObserver.observe(footer);
  }

  // Task 10: Nav Bar Selected-Item Drag Indicator
  const navIndicator = document.querySelector('.nav-indicator');
  const navLinks = document.querySelectorAll('.nav-link');
  if (navIndicator && navLinks.length > 0) {
    const updateIndicator = (activeEl) => {
      if (!activeEl) return;
      const navLinksContainer = document.querySelector('.nav-links');
      const elRect = activeEl.getBoundingClientRect();
      const containerRect = navLinksContainer.getBoundingClientRect();
      
      // Add padding so indicator covers full link area
      const padX = 16;
      const padY = 8;
      navIndicator.style.width = `${elRect.width + padX}px`;
      navIndicator.style.height = `${elRect.height + padY}px`;
      
      // Calculate position relative to the nav-links container which is stable
      // Add the container's offset relative to the navbar
      const navRect = navbar.getBoundingClientRect();
      const left = (elRect.left - navRect.left) - (padX / 2);
      const top = (elRect.top - navRect.top) - (padY / 2);
      
      navIndicator.style.transform = `translate(${left}px, ${top}px)`;
    };

    let currentPath = window.location.pathname;
    if (currentPath === '/' || currentPath === '') currentPath = '/index.html';
    
    let activeLink = Array.from(navLinks).find(l => {
      const href = l.getAttribute('href');
      return currentPath.endsWith(href) || (href === '/index.html' && currentPath === '/');
    }) || navLinks[0];
    
    updateIndicator(activeLink);
    setTimeout(() => updateIndicator(activeLink), 100);

    navLinks.forEach(link => {
      link.addEventListener('mouseenter', (e) => updateIndicator(e.target));
    });
    
    document.querySelector('.nav-links').addEventListener('mouseleave', () => {
      updateIndicator(activeLink);
    });

    window.addEventListener('resize', () => updateIndicator(activeLink));
  }

  // Task 9: Testimonials Marquee
  const marquee = document.querySelector('.testimonial-marquee');
  if (marquee) {
    // Clone children to create infinite effect
    marquee.innerHTML += marquee.innerHTML;
  }



  // ======= COOKIE CONSENT BANNER =======
  const cookieBanner = document.getElementById('cookie-consent');
  if (cookieBanner && !localStorage.getItem('zeonify-cookie-consent')) {
    cookieBanner.style.display = 'flex';
  }
  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('zeonify-cookie-consent', 'accepted');
      cookieBanner.style.display = 'none';
    });
  }
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('zeonify-cookie-consent', 'declined');
      cookieBanner.style.display = 'none';
    });
  }

  // Fallback trigger for fade-ups
setTimeout(() => {
  document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
}, 800);
});
