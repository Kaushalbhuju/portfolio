/* =====================================================
   KAUSHAL BHUJU — Portfolio Script
   ===================================================== */

'use strict';

/* ===== CONFIGURABLE DATA ARRAYS ===== */
const ROLES = [
  'Python & Django Developer | Backend Development | API Integration | Linux Server Administration',
  'Python Developer | Django Developer',
  'Backend Developer | Web Application Developer'
];

/* ===== NAVBAR & MOBILE MENU ===== */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

hamburger?.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks?.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navLinks?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});

/* ===== TYPING EFFECT ===== */
const typedEl = document.getElementById('typedRole');
if (typedEl && ROLES.length) {
  let roleIdx = 0;
  let charIdx = ROLES[0].length;
  let deleting = true;

  const tick = () => {
    const current = ROLES[roleIdx];
    if (deleting) {
      charIdx--;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % ROLES.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIdx++;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 60);
    }
  };

  setTimeout(tick, 2000);
}

/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

reveals.forEach(el => revealObserver.observe(el));

/* ===== PROJECT FILTER ===== */
const pfBtns    = document.querySelectorAll('.pf-btn');
const projCards = document.querySelectorAll('.project-card');

pfBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pfBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});

/* ===== GITHUB CONTRIBUTION GRID ===== */
const contribGrid = document.getElementById('contribGrid');
if (contribGrid) {
  const levels = [0, 1, 2, 0, 3, 2, 1, 4, 2, 1, 0, 2, 3, 4, 2, 1, 3, 2, 0, 1];
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement('div');
    const lvl = levels[(i * 7 + (i % 5)) % levels.length];
    cell.className = 'c-cell' + (lvl > 0 ? ` c-${lvl}` : '');
    contribGrid.appendChild(cell);
  }
}

/* ===== SUPABASE CONFIG ===== */
const SUPABASE_URL = 'https://vhxqewsbbxzyumeaksqo.supabase.co';
const SUPABASE_KEY = 'sb_publishable_kKHDjBwX6xoCAc-5WzKv3w_rGaY5-FG';
const SUPABASE_TABLE = 'contact_messages';

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

contactForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  const original = btn.innerHTML;

  if (formStatus) {
    formStatus.className = 'form-status';
    formStatus.textContent = '';
  }

  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    inquiry: document.getElementById('inquiry').value,
    message: document.getElementById('message').value.trim()
  };

  btn.innerHTML = '<span>Sending...</span><i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i>';
  btn.disabled = true;

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      let errMsg = `Request failed (${res.status})`;
      try {
        const errJson = await res.json();
        errMsg = errJson.message || errJson.error || errMsg;
      } catch (_) {
        const errText = await res.text();
        if (errText) errMsg = errText;
      }
      throw new Error(errMsg);
    }

    btn.innerHTML = '<span>Message Sent</span><i class="fas fa-check" aria-hidden="true"></i>';
    btn.style.background = '#059669';
    if (formStatus) {
      formStatus.className = 'form-status success';
      formStatus.textContent = 'Thanks for reaching out! Your message has been received.';
    }
    contactForm.reset();

    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
      btn.disabled = false;
    }, 2600);
  } catch (err) {
    console.error('Supabase form submission error:', err);
    btn.innerHTML = original;
    btn.disabled = false;
    if (formStatus) {
      formStatus.className = 'form-status error';
      formStatus.textContent = `Could not send message: ${err.message}`;
    }
  }
});

/* ===== SCROLL SPY ===== */
const sections   = document.querySelectorAll('section[id], header[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinkEls.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-40% 0px -45% 0px' });

sections.forEach(s => spyObserver.observe(s));
