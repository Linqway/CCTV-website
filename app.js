// Navigation functionality
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Active navigation link based on scroll position
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLink) {
        navLink.classList.add('active');
      }
    }
  });
}

window.addEventListener('scroll', activateNavLink);

// Testimonials Carousel
const testimonials = [
  {
    text: '"Excellent installation service. The team was professional and completed our office setup in one day. Remote monitoring works perfectly!"',
    author: 'Rajesh Kumar',
    location: 'Office Building, Bangalore',
    rating: 5
  },
  {
    text: '"Very satisfied with the quality of cameras and support. They helped us secure our entire villa with 8 cameras. The night vision is crystal clear!"',
    author: 'Priya Sharma',
    location: 'Villa Owner, Mumbai',
    rating: 5
  },
  {
    text: '"Professional AMC service. They respond quickly and keep our warehouse surveillance running 24/7. Worth every penny for the peace of mind."',
    author: 'Amit Patel',
    location: 'Warehouse, Pune',
    rating: 5
  },
  {
    text: '"Upgraded our old analog system to IP cameras. Great improvement in video quality and smart features! The team explained everything clearly."',
    author: 'Sneha Reddy',
    location: 'Retail Store, Hyderabad',
    rating: 5
  }
];

let currentTestimonial = 0;
const testimonialTrack = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function renderTestimonial(index) {
  const testimonial = testimonials[index];
  const stars = '<i class="fas fa-star"></i>'.repeat(testimonial.rating);
  
  testimonialTrack.innerHTML = `
    <div class="testimonial-card active">
      <div class="stars">${stars}</div>
      <p class="testimonial-text">${testimonial.text}</p>
      <div class="testimonial-author">
        <strong>${testimonial.author}</strong>
        <span>${testimonial.location}</span>
      </div>
    </div>
  `;
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  renderTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  renderTestimonial(currentTestimonial);
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', nextTestimonial);
  prevBtn.addEventListener('click', prevTestimonial);

  // Auto-rotate testimonials every 5 seconds
  setInterval(nextTestimonial, 5000);
}

// Contact Form Validation and Submission
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const re = /^[0-9]{10}$/;
  return re.test(phone.replace(/[\s-]/g, ''));
}

function showError(fieldId, message) {
  const errorElement = document.getElementById(fieldId + 'Error');
  const inputElement = document.getElementById(fieldId);
  
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    inputElement.style.borderColor = '#c0152f';
  }
}

function clearError(fieldId) {
  const errorElement = document.getElementById(fieldId + 'Error');
  const inputElement = document.getElementById(fieldId);
  
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
    inputElement.style.borderColor = '';
  }
}

function clearAllErrors() {
  ['name', 'phone', 'email', 'service'].forEach(fieldId => {
    clearError(fieldId);
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    clearAllErrors();
    let isValid = true;

    // Validate name
    const name = document.getElementById('name').value.trim();
    if (name === '') {
      showError('name', 'Please enter your name');
      isValid = false;
    } else if (name.length < 2) {
      showError('name', 'Name must be at least 2 characters');
      isValid = false;
    }

    // Validate phone
    const phone = document.getElementById('phone').value.trim();
    if (phone === '') {
      showError('phone', 'Please enter your phone number');
      isValid = false;
    } else if (!validatePhone(phone)) {
      showError('phone', 'Please enter a valid 10-digit phone number');
      isValid = false;
    }

    // Validate email
    const email = document.getElementById('email').value.trim();
    if (email === '') {
      showError('email', 'Please enter your email address');
      isValid = false;
    } else if (!validateEmail(email)) {
      showError('email', 'Please enter a valid email address');
      isValid = false;
    }

    // Validate service selection
    const service = document.getElementById('service').value;
    if (service === '') {
      showError('service', 'Please select a service');
      isValid = false;
    }

    if (isValid) {
      // Simulate form submission
      contactForm.style.display = 'none';
      formSuccess.style.display = 'block';
      
      // Reset form after 5 seconds
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        formSuccess.style.display = 'none';
      }, 5000);
    }
  });

  // Clear error on input
  ['name', 'phone', 'email', 'service'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener('input', () => {
        clearError(fieldId);
      });
    }
  });
}

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections for fade-in effect
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});

// Initialize first section as visible
const firstSection = document.querySelector('section');
if (firstSection) {
  firstSection.style.opacity = '1';
  firstSection.style.transform = 'translateY(0)';
}

// Initialize testimonials carousel
renderTestimonial(currentTestimonial);