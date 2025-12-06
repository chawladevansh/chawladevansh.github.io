// ===== Section Navigation =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');

function showSection(sectionId) {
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
    e.preventDefault();
    showSection('home');
    history.pushState(null, null, '#home');
  });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
  const hash = window.location.hash.slice(1) || 'home';
  showSection(hash);
});

// Show initial section based on URL hash
const initialHash = window.location.hash.slice(1) || 'home';
showSection(initialHash);

// ===== Contact Icons Mobile Repositioning =====
function repositionContactIcons() {
  const contactIcons = document.querySelector('.contact-icons');
  const aboutSection = document.getElementById('about');

  if (window.innerWidth <= 768) {
    // On mobile, move contact icons to the top of about section
    if (aboutSection && contactIcons && !aboutSection.contains(contactIcons)) {
      const aboutContainer = aboutSection.querySelector('.container');
      if (aboutContainer) {
        aboutContainer.insertBefore(contactIcons, aboutContainer.firstChild);
      }
    }
  } else {
    // On desktop, move it back to body
    if (contactIcons && !document.body.contains(contactIcons)) {
      document.body.appendChild(contactIcons);
    } else if (contactIcons && contactIcons.parentElement !== document.body) {
      document.body.appendChild(contactIcons);
    }
  }
}

// Run on load and resize
repositionContactIcons();
window.addEventListener('resize', repositionContactIcons);

// ===== Console Easter Egg =====
console.log(
    '%c👋 Hey there!', 'font-size: 20px; font-weight: bold; color: #2d3748;');
console.log(
    '%cInterested in the code? Check out the repo!',
    'font-size: 14px; color: #5a6a85;');
