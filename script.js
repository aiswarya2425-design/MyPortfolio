/* ==========================================================================
   Aiswarya P — Portfolio Interactivity & Animations
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     2. Responsive Mobile Navigation & Active Link Tracking
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function closeMobileMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${activeId}`;
              link.classList.toggle('active', matches);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Smooth Scroll Reveal & Skill Progress Bar Animations
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const progressBars = Array.from(document.querySelectorAll('.progress-fill'));

  function animateProgressBar(bar) {
    const targetWidth = bar.getAttribute('data-width');
    if (targetWidth) {
      bar.style.width = `${targetWidth}%`;
    }
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
    progressBars.forEach(animateProgressBar);
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute('data-delay') || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
            entry.target.querySelectorAll('.progress-fill').forEach(animateProgressBar);
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Technical Skills Filter Tabs
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const shouldShow = selected === 'all' || category === selected;
        card.classList.toggle('hidden-card', !shouldShow);

        if (shouldShow) {
          card.classList.add('visible');
          card.querySelectorAll('.progress-fill').forEach(animateProgressBar);
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive AWS & Cloud Topology Explorer
     ------------------------------------------------------------------------ */
  const topoDetails = {
    aws: {
      title: 'AWS Cloud Fundamentals (Learning Level)',
      description:
        'Exploring cloud service models (IaaS/PaaS), IAM security basics, regions, availability zones, and deploying web workloads safely in AWS.'
    },
    ec2: {
      title: 'Amazon EC2 — Elastic Compute Cloud (Learning Level)',
      description:
        'Practicing launching Linux instances, managing SSH key pairs, configuring Security Groups (ports 22/80/443), and running Nginx or Dockerized services.'
    },
    ebs: {
      title: 'Amazon EBS — Elastic Block Store (Learning Level)',
      description:
        'Learning how persistent block volumes attach to EC2 instances, how snapshots work for backups, and volume sizing fundamentals.'
    },
    vpc: {
      title: 'Amazon VPC — Virtual Private Cloud (Learning Level)',
      description:
        'Understanding private cloud networking: CIDR ranges, public vs. private subnets, Route Tables, and Internet Gateways.'
    }
  };

  const topoButtons = Array.from(document.querySelectorAll('.topo-btn'));
  const topoDetailBox = document.getElementById('topology-detail');

  topoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-service');
      const info = topoDetails[key];
      if (!info || !topoDetailBox) return;

      topoButtons.forEach((b) => b.classList.toggle('active', b === btn));
      topoDetailBox.innerHTML = '';

      const heading = document.createElement('h4');
      heading.textContent = info.title;
      const body = document.createElement('p');
      body.textContent = info.description;

      topoDetailBox.appendChild(heading);
      topoDetailBox.appendChild(body);
    });
  });

  /* ------------------------------------------------------------------------
     6. Hero Terminal Typing Animation
     ------------------------------------------------------------------------ */
  const typedCommandEl = document.getElementById('typed-command');
  const terminalCommands = [
    'docker ps --all',
    'git status && git log --oneline -n 3',
    'sudo systemctl status nginx',
    'aws ec2 describe-instances --region ap-south-1'
  ];

  if (typedCommandEl) {
    if (prefersReducedMotion) {
      typedCommandEl.textContent = terminalCommands[0];
    } else {
      let cmdIdx = 0;
      let charIdx = 0;
      let deleting = false;

      const tickType = () => {
        const current = terminalCommands[cmdIdx];
        if (!deleting) {
          charIdx += 1;
          typedCommandEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tickType, 1800);
            return;
          }
          setTimeout(tickType, 55);
        } else {
          charIdx -= 1;
          typedCommandEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            cmdIdx = (cmdIdx + 1) % terminalCommands.length;
            setTimeout(tickType, 350);
            return;
          }
          setTimeout(tickType, 28);
        }
      };

      setTimeout(tickType, 600);
    }
  }

  /* ------------------------------------------------------------------------
     7. Copy Email, Placeholder Notices, CV Notice & Mailto Contact Form
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard.`);
      } catch {
        showToast(`Email: ${value}`);
      }
    });
  });

  document.querySelectorAll('.js-placeholder-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = link.getAttribute('data-placeholder-label') || 'URL';
      showToast(`Placeholder link: Add your ${label} in index.html before publishing.`);
    });
  });

  document.querySelectorAll('.js-cv-download').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Downloading CV placeholder file. Replace it with assets/Aiswarya_P_CV.pdf when ready.');
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:aiswarya2425@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client with the pre-filled message.');
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     8. Subtle Animated Background Particles (DevOps Network Nodes)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bg-particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(52, Math.max(22, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.6 + 0.9
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.48)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          const maxDist = 135;

          if (distSq < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(drawFrame);
    }

    resizeCanvas();
    drawFrame();

    let resizeTimeout = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 180);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !animationFrameId) {
        drawFrame();
      }
    });
  }
})();
