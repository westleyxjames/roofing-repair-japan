// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
      });
    });
  }

  // Accordion functionality (for FAQ page)
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const content = this.nextElementSibling;
      const icon = this.querySelector('.accordion-icon');
      
      // Toggle active class
      content.classList.toggle('active');
      if (icon) {
        icon.classList.toggle('active');
      }
      
      // Close other accordions
      accordionTriggers.forEach(otherTrigger => {
        if (otherTrigger !== trigger) {
          const otherContent = otherTrigger.nextElementSibling;
          const otherIcon = otherTrigger.querySelector('.accordion-icon');
          otherContent.classList.remove('active');
          if (otherIcon) {
            otherIcon.classList.remove('active');
          }
        }
      });
    });
  });

  // Contact Form Handling
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        serviceType: document.getElementById('serviceType').value,
        message: document.getElementById('message').value
      };
      
      // In a real application, you would send this data to a server
      console.log('Form submitted:', formData);
      
      // Show success message
      const formContainer = document.querySelector('.form-container');
      const successMessage = document.querySelector('.success-message');
      
      if (formContainer && successMessage) {
        formContainer.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Reset and show form again after 3 seconds
        setTimeout(() => {
          contactForm.reset();
          formContainer.style.display = 'block';
          successMessage.style.display = 'none';
        }, 3000);
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
});
