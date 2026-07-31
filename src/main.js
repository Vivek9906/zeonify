import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, stagger } from 'motion'

gsap.registerPlugin(ScrollTrigger)

// --- Theme Logic ---
const initTheme = () => {
  const savedTheme = localStorage.getItem('zeonify-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
};
initTheme();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
try {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Theme Toggle Button Logic
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('zeonify-theme', newTheme);
    });
  });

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

  // Core Digital Services Animation
  gsap.from('#core-services .glass-card', {
    scrollTrigger: {
      trigger: '#core-services',
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: 'power4.out',
    transformOrigin: 'bottom center',
    rotationX: 15
  });

  // Industries Section
  gsap.from('#industries .industry-card', {
    scrollTrigger: {
      trigger: '#industries',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    delay: (i) => i * 0.05,
    ease: 'power2.out'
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

  // NEW ANIMATIONS - Fade Up (Reliability Patched)
  const fadeEls = document.querySelectorAll('.fade-up');
  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(e => { 
      if(e.isIntersecting) {
        e.target.classList.add('visible');
        e.target.classList.remove('js-hidden');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -50px 0px' });
  
  fadeEls.forEach(el => {
    // Check if element is already in viewport on load/mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50 && rect.bottom > 0) {
      el.classList.add('visible');
    } else {
      el.classList.add('js-hidden');
      fadeObserver.observe(el);
    }
  });

  // NEW ANIMATIONS - Stat Counters (Reliability Patched)
  function animateCounter(el) {
    if (el.dataset.animated) return; // Prevent double trigger
    el.dataset.animated = "true";
    const target = parseInt(el.dataset.target);
    if(isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.max(target / 60, 1); // Ensure it makes progress
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }
  
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(e => { 
      if(e.isIntersecting) {
        animateCounter(e.target); 
        observer.unobserve(e.target); // Run once
      }
    });
  }, { threshold: 0 }); // Reduced threshold so it always fires
  
  document.querySelectorAll('[data-target]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      animateCounter(el);
    } else {
      statObserver.observe(el);
    }
  });
  
  // --- ZEONIFY OVERHAUL: NEW JS --- //

  // Motion One Loading Animation
  const loader = document.getElementById('page-loader');
  if (loader) {
    let hasLoaded = document.readyState === 'complete';
    window.addEventListener('load', () => { hasLoaded = true; });
    setTimeout(() => { hasLoaded = true; }, 5000); // Fallback

    const playLoaderAnimation = () => {
      try {
        console.log('Loader animation starting...');
        const sequence = [
          // 1. Fade and scale the exact logo
          ['.logo-part', { opacity: [0, 1], scale: [0.8, 1] }, { duration: 1.2, ease: 'easeOut' }],
          // 2. Spring up the letters
          ['.brand-text .letter', { y: [20, 0], opacity: [0, 1] }, { duration: 0.8, delay: stagger(0.06), at: '-0.8' }]
        ];
  
        console.log('Sequence defined, animating...');
        animate(sequence).then(() => {
          console.log('Loader sequence finished, waiting for hasLoaded:', hasLoaded);
          const checkLoad = setInterval(() => {
            console.log('Checking hasLoaded...', hasLoaded);
            if (hasLoaded) {
              clearInterval(checkLoad);
              console.log('Fading out loader...');
              animate([
                ['.loader-content', { opacity: 0, scale: 0.95 }, { duration: 0.5, ease: 'easeIn' }],
                ['#page-loader', { opacity: 0 }, { duration: 0.3, at: '+0.1' }]
              ]).then(() => {
                console.log('Loader removed.');
                loader.style.display = 'none';
                loader.remove();
              }).catch(err => {
                console.error('Error fading out loader:', err);
                alert('Loader fade out error: ' + err.message);
              });
            }
          }, 100);
        }).catch(err => {
          console.error('Error in loader sequence:', err);
          alert('Loader sequence error: ' + err.message);
        });
      } catch (err) {
        console.error('Error in playLoaderAnimation:', err);
        alert('playLoaderAnimation error: ' + err.message);
      }
    };

    playLoaderAnimation();
  }

  // Hide Floating Nav completely on Project Details page
  if (window.location.pathname.includes('work-detail.html')) {
    const topbar = document.getElementById('topbar');
    const navbar = document.getElementById('navbar');
    if (topbar) topbar.style.display = 'none';
    if (navbar) navbar.style.display = 'none';
  }

  // Mega Menu Toggle Logic - display based
  const servicesNavLink = document.getElementById('services-nav-link');
  if (servicesNavLink) {
    const megaMenu = servicesNavLink.nextElementSibling;
    if (megaMenu && megaMenu.classList.contains('mega-menu')) {
      servicesNavLink.addEventListener('click', (e) => {
        e.preventDefault();
        megaMenu.classList.toggle('active');
      });

      document.addEventListener('click', (e) => {
        if (!servicesNavLink.contains(e.target) && !megaMenu.contains(e.target)) {
          megaMenu.classList.remove('active');
        }
      });
    }
  }

  // Hide topbar CTA on contact page
  const ctaBtn = document.querySelector('.topbar .btn-cta');
  if (ctaBtn && window.location.pathname.includes('contact')) {
      ctaBtn.style.display = 'none';
  }

  // Portfolio Categorization Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterItems = document.querySelectorAll('.filter-item');
  if (filterBtns.length > 0 && filterItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');
        filterItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'flex';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300); // Wait for transition
          }
        });
      });
    });
  }

  // Footer visibility → hide floating nav pill with inline styles (avoids CSS specificity conflicts)
  const footer = document.querySelector('.footer');
  const topbar = document.getElementById('topbar');
  const navbar = document.getElementById('navbar');
  if (footer && navbar) {
    // Set up smooth transition directly on the element
    navbar.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease';

    const footerObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          // Hide floating nav pill by sliding it down off-screen
          navbar.style.transform = 'translateX(-50%) translateY(120px)';
          navbar.style.opacity = '0';
          navbar.style.pointerEvents = 'none';
          // Hide topbar too
          if (topbar) {
            topbar.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            topbar.style.transform = 'translateY(-20px)';
            topbar.style.opacity = '0';
            topbar.style.pointerEvents = 'none';
          }
        } else {
          // Show floating nav pill
          navbar.style.transform = 'translateX(-50%) translateY(0)';
          navbar.style.opacity = '1';
          navbar.style.pointerEvents = '';
          // Show topbar
          if (topbar) {
            topbar.style.transform = '';
            topbar.style.opacity = '';
            topbar.style.pointerEvents = '';
          }
        }
      });
    }, { threshold: 0 });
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
      if (currentPath.includes('/services') && l.id === 'services-nav-link') return true;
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


  // ======= NEW MARQUEE SERVICES LOGIC =======
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceTitle = document.getElementById('service-card-title');
  const serviceDesc = document.getElementById('service-card-desc');
  const serviceIcon = document.getElementById('service-card-icon');
  const serviceCardContent = document.getElementById('service-card-content');
  const serviceCardDisplay = document.getElementById('service-card-display');

  const servicesData = {
      marketing: {
          title: "Marketing & SEO",
          desc: "Comprehensive digital marketing strategies, driven by data and deep competitive research to boost your online visibility and maximize ROI across all channels.",
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
          color: "#00C2FF"
      },
      websites: {
          title: "Websites",
          desc: "High-performing, responsive websites built from scratch to drive conversions and engage users. Designed for speed, security, and seamless experiences.",
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
          color: "#a78bfa"
      },
      apps: {
          title: "Apps & Platforms",
          desc: "Custom mobile and web applications designed for performance and scale.",
          icon: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
          color: "#34d399"
      }
  };

  if (serviceTabs.length > 0) {
      serviceTabs.forEach(tab => {
          tab.addEventListener('click', () => {
              const serviceKey = tab.getAttribute('data-service');
              const data = servicesData[serviceKey];
              if (!data) return;

              // Reset tabs
              serviceTabs.forEach(t => {
                  t.classList.remove('active');
                  t.classList.remove('text-white');
                  t.classList.add('text-gray-400');
                  const ind = t.querySelector('.indicator');
                  if(ind) ind.classList.remove('active-pulse');
                  
              });

              // Set active tab
              tab.classList.add('active', 'text-white');
              tab.classList.remove('text-gray-400');
              const activeInd = tab.querySelector('.indicator');
              
              if(activeInd) activeInd.classList.add('active-pulse');

              // Animate Card Change
              if (serviceCardContent && serviceCardDisplay) {
                  serviceCardContent.classList.add('fade-out');
                  serviceCardDisplay.style.transform = 'scale(0.98)';
                  
                  setTimeout(() => {
                      serviceTitle.textContent = data.title;
                      serviceDesc.textContent = data.desc;
                      serviceIcon.innerHTML = data.icon;
                      serviceIcon.style.color = data.color;
                      // Convert hex to rgb for background
                      const hex = data.color.replace('#', '');
                      const r = parseInt(hex.substring(0, 2), 16);
                      const g = parseInt(hex.substring(2, 4), 16);
                      const b = parseInt(hex.substring(4, 6), 16);
                      serviceIcon.style.background = `rgba(${r}, ${g}, ${b}, 0.1)`;

                      serviceCardContent.classList.remove('fade-out');
                      serviceCardDisplay.style.transform = '';
                  }, 300);
              }
          });
      });
  }

} catch(e) { alert('MAIN JS ERROR: ' + e.message + '\n' + e.stack); } });


// --- Mobile Navigation Overlay Logic ---
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');

  if (mobileMenuBtn && mobileNavClose && mobileNavOverlay) {
    const toggleMenu = () => {
      const isActive = mobileNavOverlay.classList.contains('active');
      if (isActive) {
        mobileNavOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
      } else {
        mobileNavOverlay.classList.add('active');
        document.body.classList.add('menu-open');
      }
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileNavClose.addEventListener('click', toggleMenu);
  }
});
