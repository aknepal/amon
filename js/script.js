// ============================================================
// KULUNG AMAN — PORTFOLIO SCRIPT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. NAVBAR — scroll shadow, active link, mobile menu
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle.addEventListener('click', () => {
    const isOpen = navMobile.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('[data-nav-link]').forEach((a) => {
            const href = a.getAttribute('href');
            a.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((s) => activeObserver.observe(s));

  /* ---------------------------------------------------------
     2. THEME TOGGLE (dark / light, persisted)
  --------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const root = document.documentElement;

  const sunPath = '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>';
  const moonPath = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';

  const applyTheme = (theme) => {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      themeIcon.innerHTML = moonPath;
    } else {
      root.removeAttribute('data-theme');
      themeIcon.innerHTML = sunPath;
    }
  };

  const savedTheme = localStorage.getItem('ka-theme') || 'dark';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('ka-theme', next);
  });

  /* ---------------------------------------------------------
     3. TYPEWRITER — cycling roles in the hero
  --------------------------------------------------------- */
  const roles = [
    'Full Stack Developer',
    'Computer Engineering Student',
    'Web Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
  ];
  const typewriterEl = document.getElementById('typewriter');
  const caretEl = document.getElementById('caret');
  caretEl.classList.add('is-on');

  let roleIndex = 0, charIndex = 0, deleting = false;

  const type = () => {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      typewriterEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        return setTimeout(type, 1600);
      }
    } else {
      charIndex--;
      typewriterEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 40 : 80);
  };
  type();

  /* ---------------------------------------------------------
     4. AMBIENT HERO PARTICLES
  --------------------------------------------------------- */
  const nodeContainer = document.getElementById('heroNodes');
  const NODE_COUNT = 18;
  for (let i = 0; i < NODE_COUNT; i++) {
    const node = document.createElement('span');
    node.className = 'hero-node';
    node.style.top = `${Math.random() * 100}%`;
    node.style.left = `${Math.random() * 100}%`;
    node.style.animationDelay = `${Math.random() * 3}s`;
    nodeContainer.appendChild(node);
  }

  /* ---------------------------------------------------------
     5. SCROLL REVEAL
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------------
     6. SKILLS — logos + confidence levels
  --------------------------------------------------------- */
  const skills = [
    {
      name: 'HTML & CSS', level: 95,
      color: '#e34f26',
      svg: '<path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z"/><path d="M7.5 7h9l-.3 3.4H10l.2 2.3h6l-.4 4.1-3.8 1.1-3.8-1.1-.2-2.4"/>'
    },
    {
      name: 'JavaScript', level: 90,
      color: '#f7df1e', fill: true,
      svg: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M8 15.5c0 1.1.6 1.8 1.7 1.8S11.5 16.5 11.5 15.3V9M13.5 15.3c.2 1 1.1 1.7 2.1 1.7 1.2 0 2-.7 2-1.6 0-1-.7-1.4-1.9-1.8l-.4-.1c-1.2-.4-1.9-1-1.9-2.1 0-1.1.9-1.9 2.1-1.9 1 0 1.7.4 2.1 1.2" stroke="#111" fill="none" stroke-width="1.4"/>'
    },
    {
      name: 'React', level: 85,
      color: '#38bdf8',
      svg: '<ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.8" fill="#38bdf8" stroke="none"/>'
    },
    {
      name: 'Python', level: 80,
      color: '#3776ab',
      svg: '<path d="M12 2c-4 0-3.8 1.7-3.8 1.7v1.8h3.9v.6H6.6S4 5.8 4 9.9s2.3 4 2.3 4h1.4v-2s-.1-2.3 2.2-2.3h3.7s2.1 0 2.1-2V4.1S16 2 12 2Zm-2.2 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z"/><path d="M12 22c4 0 3.8-1.7 3.8-1.7v-1.8h-3.9v-.6h5.5S20 18.2 20 14.1s-2.3-4-2.3-4h-1.4v2s.1 2.3-2.2 2.3H10.4s-2.1 0-2.1 2v3.6S8 22 12 22Zm2.2-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z"/>'
    },
    {
      name: 'C / C++', level: 75,
      color: '#a855f7',
      svg: '<circle cx="12" cy="12" r="9.5"/><path d="M15.2 9.3a3.8 3.8 0 1 0 0 5.4" fill="none" stroke-width="1.6"/><path d="M17 10.5h2M18 9.5v2M20.5 10.5h2M21.5 9.5v2" stroke-width="1.4"/>'
    },
    {
      name: 'Git & GitHub', level: 88,
      color: '#f97316',
      svg: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/>'
    },
    {
      name: 'Figma', level: 70,
      color: '#ec4899',
      svg: '<path d="M9 2h4a3 3 0 0 1 0 6H9V2Z"/><path d="M9 8h4a3 3 0 1 1 0 6H9a3 3 0 0 1 0-6Z" fill="none" stroke-width="1.6"/><path d="M9 14a3 3 0 1 0 3 3v-3H9Z"/><circle cx="15" cy="17" r="3"/>'
    },
    {
      name: 'REST APIs', level: 82,
      color: '#34d399',
      svg: '<rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke-width="1.6"/><path d="M7 9l-2 3 2 3M17 9l2 3-2 3M13 8l-2 8" stroke-width="1.6" fill="none"/>'
    },
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  skills.forEach((skill, i) => {
    const card = document.createElement('div');
    card.className = 'skill-card reveal';
    card.style.transitionDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="skill-top">
        <div class="skill-logo">
          <svg viewBox="0 0 24 24" ${skill.fill ? 'fill="' + skill.color + '"' : 'fill="none" stroke="' + skill.color + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${skill.svg}</svg>
        </div>
        <div class="skill-name-wrap">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-level-tag">${levelLabel(skill.level)}</span>
        </div>
      </div>
      <div class="skill-bar-track"><div class="skill-bar-fill" data-level="${skill.level}"></div></div>
      <span class="skill-pct">${skill.level}%</span>
    `;
    skillsGrid.appendChild(card);
  });

  function levelLabel(level) {
    if (level >= 90) return 'Expert';
    if (level >= 80) return 'Advanced';
    if (level >= 70) return 'Proficient';
    return 'Familiar';
  }

  // Animate skill bars into view
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.skill-bar-fill');
          if (fill) {
            requestAnimationFrame(() => {
              fill.style.width = `${fill.dataset.level}%`;
            });
          }
          entry.target.classList.add('is-visible');
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  // Observe after cards are in the DOM
  document.querySelectorAll('.skill-card').forEach((el) => skillObserver.observe(el));

  /* ---------------------------------------------------------
     7. CONTACT FORM — validate + hand off via mailto
  --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const formNoteText = document.getElementById('formNoteText');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName');
    const email = document.getElementById('fEmail');
    const subject = document.getElementById('fSubject');
    const message = document.getElementById('fMessage');

    [name, email, message].forEach((f) => f.classList.remove('field-error'));

    let valid = true;
    if (!name.value.trim()) { name.classList.add('field-error'); valid = false; }
    if (!email.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) { email.classList.add('field-error'); valid = false; }
    if (!message.value.trim()) { message.classList.add('field-error'); valid = false; }

    if (!valid) {
      formNote.style.display = 'flex';
      formNote.style.background = 'rgba(248,113,113,.1)';
      formNote.style.borderColor = 'rgba(248,113,113,.3)';
      formNote.style.color = '#fca5a5';
      formNoteText.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }

    const mailSubject = encodeURIComponent(subject.value.trim() || `Portfolio message from ${name.value}`);
    const mailBody = encodeURIComponent(`${message.value}\n\n— ${name.value} (${email.value})`);
    window.location.href = `mailto:info.kulungaman@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    formNote.style.display = 'flex';
    formNote.style.background = 'rgba(52,211,153,.1)';
    formNote.style.borderColor = 'rgba(52,211,153,.3)';
    formNote.style.color = '#6ee7b7';
    formNoteText.textContent = 'Your email app should open with the message ready to send.';
    form.reset();
  });

  /* ---------------------------------------------------------
     8. FOOTER YEAR
  --------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
