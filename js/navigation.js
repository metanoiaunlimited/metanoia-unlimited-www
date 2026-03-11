/* NAVIGATION FUNCTIONALITY */

(function() {
  'use strict';

  // HIGHLIGHT ACTIVE NAV LINK
  function updateActiveLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '/' && href === '/') || (currentPage === '/index.html' && href === '/')) {
        link.classList.add('active');
      }
    });
  }

  // UPDATE ON PAGE LOAD
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateActiveLink);
  } else {
    updateActiveLink();
  }

  // UPDATE ON NAVIGATION
  window.addEventListener('popstate', updateActiveLink);

  console.log('✓ Navigation loaded');
})();
