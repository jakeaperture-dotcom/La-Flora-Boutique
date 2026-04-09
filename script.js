document.addEventListener("DOMContentLoaded", () => {
  
  /* 1. SCROLL THREAD PROGRESS */
  const scrollThread = document.getElementById('scroll-thread');
  
  function updateScrollProgress() {
    const scrollPx = document.documentElement.scrollTop;
    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    // Prevent division by zero if page is too short
    if (winHeightPx <= 0) return; 
    const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
    document.documentElement.style.setProperty('--scroll-progress', scrolled);
  }
  
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress(); // Init


  /* 2. INTERSECTION OBSERVER FOR REVEALS */
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -10% 0px"
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Unobserve after revealing to keep it visible permanently
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe text masks and fade-ups
  document.querySelectorAll('.mask-wrap, .fade-up').forEach(el => {
    revealObserver.observe(el);
  });


  /* 3. PARALLAX IMAGE SCROLLING */
  const parallaxImages = document.querySelectorAll('.parallax-img');
  
  function updateParallax() {
    parallaxImages.forEach(img => {
      // Get the speed from data attribute
      const speed = img.getAttribute('data-speed') || 0.1;
      
      // Calculate how far the image is from the center of the viewport
      const rect = img.getBoundingClientRect();
      const centerY = rect.top + (rect.height / 2);
      const windowCenterY = window.innerHeight / 2;
      
      // Calculate offset
      const diff = centerY - windowCenterY;
      const move = diff * speed;
      
      // Apply transform
      img.style.transform = `scale(1.1) translateY(${move}px)`;
    });
  }
  
  // Use requestAnimationFrame for smooth parallax without blocking main thread
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateParallax();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });


  /* 4. NAVBAR BLUR & HIDE ON SCROLL */
  let lastScrollY = window.scrollY;
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Add/remove background blur depending on scroll position
    if (currentScrollY > 50) {
      navbar.classList.add('bg-cream/90', 'shadow-sm', 'py-3');
      navbar.classList.remove('bg-cream/80', 'py-5');
    } else {
      navbar.classList.add('bg-cream/80', 'py-5');
      navbar.classList.remove('bg-cream/90', 'shadow-sm', 'py-3');
    }

    // Hide navbar scrolling down, show scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 300) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScrollY = currentScrollY;
  }, { passive: true });

});