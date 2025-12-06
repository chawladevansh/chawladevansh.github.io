// ===== Section Navigation (Desktop Only) =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');

function isMobile() {
  return window.innerWidth <= 768;
}

function showSection(sectionId) {
  // Skip section switching on mobile - show all sections
  if (isMobile()) {
    return;
  }

  // Remove active class from all sections
  sections.forEach(section => {
    section.classList.remove('active');
  });

  // Remove active class from all nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Add active class to clicked nav link
  const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }
}

// Handle navigation clicks (exclude resume button)
navLinks.forEach(link => {
  // Only add event listener if it has a data-section attribute
  if (link.hasAttribute('data-section')) {
    link.addEventListener('click', (e) => {
      if (isMobile()) return;  // Skip on mobile

      e.preventDefault();
      const sectionId = link.getAttribute('data-section');
      showSection(sectionId);

      // Update URL hash without scrolling
      history.pushState(null, null, `#${sectionId}`);
    });
  }
});

// Handle logo click
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('click', (e) => {
    if (isMobile()) return;  // Skip on mobile

    e.preventDefault();
    showSection('home');
    history.pushState(null, null, '#home');
  });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
  if (isMobile()) return;  // Skip on mobile

  const hash = window.location.hash.slice(1) || 'home';
  showSection(hash);
});

// Show initial section based on URL hash (desktop only)
if (!isMobile()) {
  const initialHash = window.location.hash.slice(1) || 'home';
  showSection(initialHash);
}

// Contact icons are now part of the home section HTML
// No repositioning needed - they stay in home section on all devices

// ===== Scroll Indicator =====
let scrollTimeout;
let hasScrolled = false;

function hideScrollIndicator() {
  if (!hasScrolled) {
    hasScrolled = true;
    document.body.classList.add('scrolled');
  }
}

// Hide scroll indicator on scroll (mobile only)
if (window.innerWidth <= 768) {
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(hideScrollIndicator, 100);
  }, {passive: true});

  // Also hide on touch move
  document.addEventListener('touchmove', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(hideScrollIndicator, 100);
  }, {passive: true});
}

// Re-check on resize
window.addEventListener('resize', () => {
  if (window.innerWidth <= 768 && !hasScrolled) {
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(hideScrollIndicator, 100);
    }, {passive: true});
  }
});

// ===== Console Easter Egg =====
console.log(
    '%c👋 Hey there!', 'font-size: 20px; font-weight: bold; color: #2d3748;');
console.log(
    '%cInterested in the code? Check out the repo!',
    'font-size: 14px; color: #5a6a85;');
