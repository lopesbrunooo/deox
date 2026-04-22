/* ============================================
   DEOX — Interactive Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Header Scroll Effect ---
  const header = document.querySelector('.header');

  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);

  // --- Mobile Menu Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15,
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Projects Modal ---
  const btnVerTodos = document.getElementById('btn-ver-todos');
  const projectsModal = document.getElementById('projects-modal');
  const projectsModalClose = document.getElementById('projects-modal-close');

  if (btnVerTodos && projectsModal) {
    btnVerTodos.addEventListener('click', () => {
      projectsModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    projectsModalClose.addEventListener('click', () => {
      projectsModal.classList.remove('active');
      document.body.style.overflow = '';
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectsModal.classList.contains('active')) {
        projectsModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  // --- Contact Form Handler ---
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');

      if (!name || !email || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      // Simulate form submission
      const button = contactForm.querySelector('button[type="submit"]');
      const originalText = button.textContent;
      button.textContent = 'ENVIANDO...';
      button.disabled = true;

      setTimeout(() => {
        button.textContent = 'MENSAGEM ENVIADA ✓';
        button.style.backgroundColor = '#2d6a4f';
        button.style.borderColor = '#2d6a4f';

        setTimeout(() => {
          button.textContent = originalText;
          button.style.backgroundColor = '';
          button.style.borderColor = '';
          button.disabled = false;
          contactForm.reset();
        }, 2500);
      }, 1200);
    });
  }

  // --- Cursor Glow Effect (Desktop only) ---
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(196, 136, 91, 0.04) 0%, transparent 70%);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  // --- Page Load Transition ---
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';

  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});
