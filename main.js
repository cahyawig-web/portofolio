/* ==========================================================
   main.js — logika website portofolio
   Bergantung pada: Bootstrap bundle (CDN) dan js/data.js
   Isi: helper, tema, navbar, render konten, filter proyek,
        modal proyek, formulir kontak, efek scroll.
   ========================================================== */
'use strict';

(function () {
  /* ---------- Helper ---------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /** Membuat elemen DOM dengan aman (tanpa innerHTML). */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value);
    });
    children.flat().forEach((child) => {
      if (child === null || child === undefined) return;
      node.append(child.nodeType ? child : document.createTextNode(child));
    });
    return node;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Foto profil (dengan cadangan jika berkas belum ada) ---------- */
  function fallbackAvatar() {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320">' +
      '<rect width="100%" height="100%" fill="#4f46e5"/>' +
      '<text x="50%" y="54%" font-family="Arial" font-size="110" font-weight="700" ' +
      'fill="#fff" text-anchor="middle" dominant-baseline="middle">' + PROFILE.initials + '</text></svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function setPhoto(img) {
    img.addEventListener('error', () => { img.src = fallbackAvatar(); }, { once: true });
    img.src = PROFILE.photo;
  }

  /* ---------- Tema terang / gelap ---------- */
  function initTheme() {
    const root = document.documentElement;
    const toggle = $('#themeToggle');
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* abaikan */ }
    const initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    function apply(theme) {
      root.setAttribute('data-bs-theme', theme);
      toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
      try { localStorage.setItem('theme', theme); } catch (e) { /* abaikan */ }
    }

    apply(initial);
    toggle.addEventListener('click', () => {
      apply(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Navbar ---------- */
  function initNavbar() {
    const nav = $('#mainNav');
    const menu = $('#navMenu');
    const links = $$('.nav-link', nav);
    const sections = links.map((a) => $(a.getAttribute('href')));

    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);

      // Menandai menu aktif sesuai posisi scroll
      const position = window.scrollY + 120;
      let activeIndex = 0;
      sections.forEach((section, i) => { if (section && section.offsetTop <= position) activeIndex = i; });
      links.forEach((a, i) => a.classList.toggle('active', i === activeIndex));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Menutup menu mobile setelah salah satu tautan diklik
    links.forEach((a) => a.addEventListener('click', () => {
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }));
  }

  /* ---------- Hero ---------- */
  function typeRoles(target, roles) {
    if (prefersReducedMotion) { target.textContent = roles[0]; return; }
    let roleIndex = 0;
    let charCount = 0;
    let deleting = false;

    function tick() {
      const word = roles[roleIndex];
      target.textContent = word.slice(0, charCount);
      let delay = deleting ? 45 : 90;

      if (!deleting && charCount === word.length) { deleting = true; delay = 1400; }
      else if (deleting && charCount === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
      else { charCount += deleting ? -1 : 1; }

      setTimeout(tick, delay);
    }
    tick();
  }

  function renderHero() {
    $('#heroName').textContent = PROFILE.name;
    $('#heroTagline').textContent = PROFILE.tagline;
    $('#navBrand').textContent = PROFILE.name.split(' ')[0];
    setPhoto($('#heroPhoto'));
    typeRoles($('#typedRole'), PROFILE.roles);
  }

  /* ---------- About ---------- */
  function renderAbout() {
    setPhoto($('#aboutPhoto'));
    const text = $('#aboutText');
    PROFILE.about.forEach((paragraph) => text.append(el('p', { text: paragraph })));

    const info = $('#aboutInfo');
    PROFILE.info.forEach((item) => {
      info.append(
        el('dt', { class: 'col-sm-3', text: item.label }),
        el('dd', { class: 'col-sm-9', text: item.value })
      );
    });
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const tech = $('#techSkills');
    SKILLS.technical.forEach((skill) => {
      const bar = el('div', { class: 'skill-bar', 'data-level': skill.level });
      tech.append(
        el('div', { class: 'skill-item' },
          el('div', { class: 'skill-head' }, el('span', { text: skill.name }), el('span', { text: skill.level + '%' })),
          el('div', { class: 'skill-track', role: 'progressbar', 'aria-valuenow': skill.level, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': skill.name }, bar)
        )
      );
    });

    const soft = $('#softSkills');
    SKILLS.soft.forEach((name) => soft.append(el('span', { class: 'soft-badge', text: name })));

    // Bar skill terisi saat area terlihat di layar
    const fill = (bar) => { bar.style.width = bar.dataset.level + '%'; };
    const bars = $$('.skill-bar');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { fill(entry.target); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      bars.forEach((bar) => observer.observe(bar));
    } else {
      bars.forEach(fill);
    }
  }

  /* ---------- Proyek: kartu, filter, modal ---------- */
  function renderProjects() {
    const grid = $('#projectGrid');
    const filters = $('#projectFilters');
    const modalEl = $('#projectModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

    // Kartu proyek
    PROJECTS.forEach((project) => {
      const button = el('button', { type: 'button', class: 'btn btn-sm btn-outline-brand mt-auto align-self-start' }, 'Lihat Detail');
      button.addEventListener('click', () => openProject(project));

      grid.append(
        el('div', { class: 'col-md-6 col-lg-4 project-item', 'data-category': project.category },
          el('article', { class: 'card project-card' },
            el('div', { class: 'project-thumb', 'aria-hidden': 'true', text: project.emoji }),
            el('div', { class: 'card-body d-flex flex-column' },
              el('span', { class: 'project-cat', text: project.category }),
              el('h3', { class: 'h5 mt-1', text: project.title }),
              el('p', { class: 'text-body-secondary', text: project.summary }),
              el('div', { class: 'd-flex flex-wrap gap-2 mb-3' }, project.tags.map((t) => el('span', { class: 'tag', text: t }))),
              button
            )
          )
        )
      );
    });

    // Tombol filter kategori
    const categories = ['Semua', ...new Set(PROJECTS.map((p) => p.category))];
    categories.forEach((category, i) => {
      const button = el('button', { type: 'button', class: 'btn btn-sm btn-outline-brand' + (i === 0 ? ' active' : ''), 'aria-pressed': i === 0 }, category);
      button.addEventListener('click', () => {
        $$('button', filters).forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        $$('.project-item', grid).forEach((item) => {
          item.classList.toggle('hide', category !== 'Semua' && item.dataset.category !== category);
        });
      });
      filters.append(button);
    });

    // Isi dan buka modal detail
    function openProject(project) {
      $('#projectModalTitle').textContent = project.title;
      $('#projectModalMeta').textContent = project.category + ' · ' + project.role;
      $('#projectModalSummary').textContent = project.summary;

      const list = $('#projectModalDetails');
      list.replaceChildren(...project.details.map((d) => el('li', { text: d })));

      const tags = $('#projectModalTags');
      tags.replaceChildren(...project.tags.map((t) => el('span', { class: 'tag', text: t })));

      const link = $('#projectModalLink');
      if (project.link) { link.href = project.link; link.classList.remove('d-none'); }
      else { link.classList.add('d-none'); }

      modal.show();
    }
  }

  /* ---------- Kontak & formulir ---------- */
  function renderContact() {
    const items = [
      { icon: '✉️', label: CONTACT.email, href: 'mailto:' + CONTACT.email },
      { icon: '📞', label: CONTACT.phone, href: CONTACT.whatsapp },
      { icon: '💼', label: 'LinkedIn', href: CONTACT.linkedin },
      { icon: '💻', label: 'GitHub', href: CONTACT.github }
    ];
    const list = $('#contactList');
    items.forEach((item) => {
      list.append(
        el('li', {},
          el('a', { href: item.href, target: '_blank', rel: 'noopener' },
            el('span', { class: 'contact-icon', 'aria-hidden': 'true', text: item.icon }),
            el('span', { text: item.label })
          )
        )
      );
    });
  }

  function initContactForm() {
    const form = $('#contactForm');
    const status = $('#formStatus');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;

      const name = $('#cName').value.trim();
      const email = $('#cEmail').value.trim();
      const message = $('#cMessage').value.trim();

      // Membuka aplikasi email dengan isi pesan yang sudah terisi
      const subject = encodeURIComponent('Pesan dari website portofolio: ' + name);
      const body = encodeURIComponent(message + '\n\nSalam,\n' + name + '\n' + email);
      window.location.href = 'mailto:' + CONTACT.email + '?subject=' + subject + '&body=' + body;

      status.textContent = 'Terima kasih, ' + name + '! Aplikasi email Anda akan terbuka untuk mengirim pesan.';
      status.classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    $('#footerText').textContent = '© ' + new Date().getFullYear() + ' ' + PROFILE.name + '. Dibuat dengan HTML, CSS, JavaScript & Bootstrap.';
    const links = $('#footerLinks');
    [['LinkedIn', CONTACT.linkedin], ['GitHub', CONTACT.github], ['Email', 'mailto:' + CONTACT.email]].forEach(([label, href]) => {
      links.append(el('a', { href, target: '_blank', rel: 'noopener', text: label }));
    });
  }

  /* ---------- Efek scroll: muncul perlahan & tombol ke atas ---------- */
  function initScrollEffects() {
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.12 });
      reveals.forEach((item) => observer.observe(item));
    } else {
      reveals.forEach((item) => item.classList.add('visible'));
    }

    const backToTop = $('#backToTop');
    window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 400), { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));
  }

  /* ---------- Mulai ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    document.title = 'Portofolio | ' + PROFILE.name;
    initTheme();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderContact();
    renderFooter();
    initContactForm();
    initNavbar();
    initScrollEffects();
  });
})();
