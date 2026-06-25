document.addEventListener('DOMContentLoaded', function() {

  // Mobile menu toggle
  const toggle = document.querySelector('.navbar-mobile-toggle');
  const navbar = document.querySelector('.navbar');
  if (toggle) {
    toggle.addEventListener('click', function() {
      navbar.classList.toggle('menu-open');
    });
  }

  // Smooth scroll & close mobile menu on link click
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function() {
      navbar.classList.remove('menu-open');
    });
  });

  // Navbar scroll effect
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(5,14,14,.97)';
    } else {
      navbar.style.background = 'rgba(5,14,14,.85)';
    }
  });

  // Active navbar link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-links a');
  window.addEventListener('scroll', function() {
    var current = '';
    sections.forEach(function(section) {
      var sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Módulos accordion
  document.querySelectorAll('.modulo-header').forEach(function(header) {
    header.addEventListener('click', function() {
      var modulo = this.closest('.modulo');
      var wasOpen = modulo.classList.contains('open');
      document.querySelectorAll('.modulo').forEach(function(m) {
        m.classList.remove('open');
        m.querySelector('.modulo-toggle').textContent = '+';
      });
      if (!wasOpen) {
        modulo.classList.add('open');
        modulo.querySelector('.modulo-toggle').textContent = '−';
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function(question) {
    question.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i) {
        i.classList.remove('open');
      });
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  // Ruta del estudiante tabs
  document.querySelectorAll('.ruta-tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.ruta-tab').forEach(function(t) {
        t.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

  // Entregables list hover
  document.querySelectorAll('.entregables-list li').forEach(function(li) {
    li.addEventListener('click', function() {
      document.querySelectorAll('.entregables-list li').forEach(function(item) {
        item.classList.remove('active');
      });
      this.classList.add('active');
    });
  });

  // Countdown timer (target: June 29, 2026 19:00 UTC-5)
  var targetDate = new Date('2026-06-29T19:00:00-05:00').getTime();
  function updateCountdown() {
    var now = new Date().getTime();
    var diff = targetDate - now;
    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      return;
    }
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var secs = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Scroll reveal animation
  var observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('section').forEach(function(section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Hero should always be visible
  var hero = document.querySelector('.hero');
  if (hero) {
    hero.style.opacity = '1';
    hero.style.transform = 'none';
  }
});
