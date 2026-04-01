// Initialize AOS (Animate on Scroll)
AOS.init({ 
  duration: 800, 
  once: false, 
  mirror: true,
  offset: 100
});

// Create moving particles for hero background
function createParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  // Clear existing particles
  container.innerHTML = '';
  
  for (let i = 0; i < 50; i++) {
    let p = document.createElement('div');
    p.classList.add('particle');
    let size = Math.random() * 8 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = Math.random() * 12 + 6 + 's';
    p.style.animationDelay = Math.random() * 8 + 's';
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}
createParticles();

// Navbar scroll effect + scroll progress
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Scroll progress
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) progressBar.style.width = scrolled + '%';
  
  // Back to top button visibility
  const toTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    toTop.style.opacity = '1';
    toTop.style.visibility = 'visible';
  } else {
    toTop.style.opacity = '0';
    toTop.style.visibility = 'hidden';
  }
});

// Mobile hamburger menu
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

if (menuIcon && navLinks) {
  menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuIcon.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
  
  // Close menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = menuIcon.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });
}

// Counter animation with Intersection Observer
const counters = document.querySelectorAll('.stat-number');
const observerStats = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let count = 0;
      const increment = target > 100 ? Math.ceil(target / 60) : Math.ceil(target / 40);
      const update = () => {
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          el.innerText = count;
          setTimeout(update, 25);
        } else {
          el.innerText = target;
        }
      };
      update();
      observerStats.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => observerStats.observe(c));

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const gridItems = document.querySelectorAll('.grid-item');

function filterPortfolio(category) {
  gridItems.forEach(item => {
    const itemCategory = item.getAttribute('data-category');
    if (category === 'all' || itemCategory === category) {
      item.style.display = 'block';
      item.style.animation = 'fadeInUp 0.4s ease-out';
    } else {
      item.style.display = 'none';
    }
  });
}

if (filterButtons.length > 0 && gridItems.length > 0) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      filterPortfolio(category);
    });
  });
}

// Lightbox functionality for portfolio images
function setupLightbox() {
  const portfolioItems = document.querySelectorAll('.grid-item');
  
  portfolioItems.forEach(item => {
    // Remove existing listeners by cloning to avoid duplicates
    const newItem = item.cloneNode(true);
    if (item.parentNode) {
      item.parentNode.replaceChild(newItem, item);
    }
    
    const img = newItem.querySelector('img');
    const title = newItem.querySelector('.overlay-port h4')?.innerText || 'Photography';
    
    newItem.addEventListener('click', (e) => {
      e.stopPropagation();
      
      if (!img || !img.src) return;
      
      // Create lightbox
      const lightbox = document.createElement('div');
      lightbox.style.position = 'fixed';
      lightbox.style.top = '0';
      lightbox.style.left = '0';
      lightbox.style.width = '100%';
      lightbox.style.height = '100%';
      lightbox.style.background = 'rgba(44, 62, 80, 0.98)';
      lightbox.style.display = 'flex';
      lightbox.style.flexDirection = 'column';
      lightbox.style.alignItems = 'center';
      lightbox.style.justifyContent = 'center';
      lightbox.style.zIndex = '2000';
      lightbox.style.cursor = 'pointer';
      lightbox.style.backdropFilter = 'blur(10px)';
      
      // Loading indicator
      const loadingDiv = document.createElement('div');
      loadingDiv.innerHTML = '<i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: #F5F5DC;"></i>';
      loadingDiv.style.position = 'absolute';
      lightbox.appendChild(loadingDiv);
      
      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.alt = title;
      bigImg.style.maxWidth = '90%';
      bigImg.style.maxHeight = '80%';
      bigImg.style.borderRadius = '24px';
      bigImg.style.boxShadow = '0 0 40px rgba(0, 0, 0, 0.5)';
      bigImg.style.opacity = '0';
      bigImg.style.transition = 'opacity 0.3s ease';
      
      bigImg.onload = () => {
        loadingDiv.remove();
        bigImg.style.opacity = '1';
      };
      
      const caption = document.createElement('h3');
      caption.textContent = title;
      caption.style.color = '#F5F5DC';
      caption.style.marginTop = '1.5rem';
      caption.style.fontSize = '1.2rem';
      caption.style.fontFamily = "'Playfair Display', serif";
      caption.style.opacity = '0';
      caption.style.transition = 'opacity 0.3s ease';
      
      const closeBtn = document.createElement('div');
      closeBtn.innerHTML = '<i class="fas fa-times"></i>';
      closeBtn.style.position = 'absolute';
      closeBtn.style.top = '20px';
      closeBtn.style.right = '30px';
      closeBtn.style.fontSize = '2rem';
      closeBtn.style.color = '#F5F5DC';
      closeBtn.style.cursor = 'pointer';
      closeBtn.style.zIndex = '2001';
      closeBtn.style.transition = 'transform 0.3s ease';
      closeBtn.onmouseenter = () => closeBtn.style.transform = 'scale(1.1)';
      closeBtn.onmouseleave = () => closeBtn.style.transform = 'scale(1)';
      
      lightbox.appendChild(bigImg);
      lightbox.appendChild(caption);
      lightbox.appendChild(closeBtn);
      
      setTimeout(() => {
        caption.style.opacity = '1';
      }, 200);
      
      lightbox.onclick = (e) => {
        if (e.target === lightbox || e.target === closeBtn || e.target === closeBtn.querySelector('i')) {
          lightbox.remove();
        }
      };
      
      document.body.appendChild(lightbox);
      
      // Close on Escape key
      const escHandler = (e) => {
        if (e.key === 'Escape') {
          if (lightbox && document.body.contains(lightbox)) {
            lightbox.remove();
            document.removeEventListener('keydown', escHandler);
          }
        }
      };
      document.addEventListener('keydown', escHandler);
    });
  });
}

// Back to top button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Cursor glow effect (desktop only)
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const glow = document.getElementById('cursorGlow');

if (glow && !isTouchDevice) {
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
  
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
} else if (glow && isTouchDevice) {
  glow.style.display = 'none';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu if open
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuIcon?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    
    if (!name || !email) {
      showFormMessage('Please fill in your name and email address', 'error');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      showFormMessage('Please enter a valid email address', 'error');
      return;
    }
    
    const submitBtn = this.querySelector('.btn-submit-contact');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = 'linear-gradient(95deg, #2c3e50, #1a2a3a)';
      contactForm.reset();
      showFormMessage('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

function showFormMessage(message, type) {
  const formContainer = document.querySelector('.contact-form-container');
  let messageDiv = document.querySelector('.form-message');
  
  if (!messageDiv) {
    messageDiv = document.createElement('div');
    messageDiv.className = 'form-message';
    formContainer.appendChild(messageDiv);
  }
  
  messageDiv.textContent = message;
  messageDiv.style.padding = '0.8rem';
  messageDiv.style.borderRadius = '12px';
  messageDiv.style.marginTop = '1rem';
  messageDiv.style.textAlign = 'center';
  messageDiv.style.fontSize = '0.85rem';
  
  if (type === 'success') {
    messageDiv.style.background = 'rgba(245, 245, 220, 0.2)';
    messageDiv.style.color = '#2c3e50';
    messageDiv.style.border = '1px solid rgba(44, 62, 80, 0.3)';
  } else {
    messageDiv.style.background = 'rgba(220, 53, 69, 0.1)';
    messageDiv.style.color = '#dc3545';
    messageDiv.style.border = '1px solid rgba(220, 53, 69, 0.3)';
  }
  
  setTimeout(() => {
    if (messageDiv) {
      messageDiv.style.opacity = '0';
      setTimeout(() => {
        if (messageDiv) messageDiv.remove();
      }, 300);
    }
  }, 5000);
}

// Quick booking form handling
const bookingForm = document.querySelector('.quick-booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[placeholder="Your Name"]')?.value;
    const email = this.querySelector('input[placeholder="Email Address"]')?.value;
    const packageSelect = this.querySelector('select')?.value;
    const preferredDate = this.querySelector('input[placeholder="Preferred Date"]')?.value;
    
    if (!name || !email || !packageSelect) {
      alert('Please fill in all required fields');
      return;
    }
    
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
      submitBtn.style.background = 'linear-gradient(95deg, #2c3e50, #1a2a3a)';
      this.reset();
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 3000);
      
      alert('Booking request sent! We\'ll contact you within 24 hours to confirm.');
    }, 1000);
  });
}

// Pricing options selection
const pricingOptions = document.querySelectorAll('.pricing-option');
if (pricingOptions.length > 0) {
  pricingOptions.forEach(option => {
    option.addEventListener('click', () => {
      pricingOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');
      const packageName = option.querySelector('.option-name')?.innerText;
      const bookingSelect = document.querySelector('.quick-booking-form select');
      if (bookingSelect && packageName) {
        bookingSelect.value = packageName;
      }
    });
  });
}

// Scroll reveal animations for elements
const revealElements = document.querySelectorAll('.stat-card, .service-card, .grid-item, .testimonial-card, .timeline-item, .award-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// Active nav link highlighting based on scroll
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  let current = '';
  const scrollPosition = window.scrollY + 150;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// Add custom style for active nav link
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: #F5F5DC !important;
  }
  .navbar.scrolled .nav-links a.active {
    color: #2c3e50 !important;
  }
  .nav-links a.active:after {
    width: 100%;
  }
  .grid-item img {
    opacity: 1 !important;
    visibility: visible !important;
  }
  .form-message {
    animation: fadeInUp 0.3s ease;
  }
`;
document.head.appendChild(style);

// Fix hero text visibility on mobile (ensures cream color shows properly)
function fixHeroTextOnMobile() {
  const heroTitle = document.querySelector('.hero-content h1');
  const heroSubtitle = document.querySelector('.hero-content p');
  
  if (window.innerWidth <= 768) {
    if (heroTitle) {
      heroTitle.style.color = '#F5F5DC';
    }
    if (heroSubtitle) {
      heroSubtitle.style.color = '#F5F5DC';
    }
  } else {
    if (heroTitle) {
      heroTitle.style.color = '#F5F5DC';
    }
    if (heroSubtitle) {
      heroSubtitle.style.color = '#F5F5DC';
    }
  }
}

// Initialize all features when page loads
window.addEventListener('DOMContentLoaded', () => {
  forceImageLoad();
  setTimeout(setupLightbox, 300);
  setTimeout(forceImageLoad, 800);
  fixHeroTextOnMobile();
});

// Final check on full page load
window.addEventListener('load', () => {
  forceImageLoad();
  setupLightbox();
  fixHeroTextOnMobile();
  
  // Re-check all images
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    if (!img.complete || img.naturalWidth === 0) {
      const src = img.src;
      if (src && !src.includes('undefined') && !src.includes('placeholder')) {
        img.src = src + '?retry=' + Date.now();
      }
    }
  });
});

// Add hover effect for social cards
const socialCards = document.querySelectorAll('.social-card');
socialCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-5px)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

// Add hover effect for contact methods
const contactMethods = document.querySelectorAll('.contact-method');
contactMethods.forEach(method => {
  method.addEventListener('mouseenter', () => {
    const arrow = method.querySelector('i:last-child');
    if (arrow) arrow.style.transform = 'translateX(5px)';
  });
  method.addEventListener('mouseleave', () => {
    const arrow = method.querySelector('i:last-child');
    if (arrow) arrow.style.transform = 'translateX(0)';
  });
});

// Prevent form submission on Enter key in unwanted places
document.addEventListener('keypress', function(e) {
  if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
    e.preventDefault();
  }
});

// Add animation to stats cards on hover
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    const icon = card.querySelector('i');
    if (icon) icon.style.transform = 'scale(1.1)';
  });
  card.addEventListener('mouseleave', () => {
    const icon = card.querySelector('i');
    if (icon) icon.style.transform = 'scale(1)';
  });
});

// Add smooth reveal for service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.05}s`;
});

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(function() {
    fixHeroTextOnMobile();
    // Reinitialize any responsive-specific features
    if (window.innerWidth > 768) {
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuIcon?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  }, 250);
});