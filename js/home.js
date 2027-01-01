document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = (() => {
    try { return localStorage.getItem('portfolio-theme'); } catch (_) { return null; }
  })();
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : preferredTheme;

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'dark' ? '#151014' : '#FBF7F2';
    document.querySelectorAll('.brand-logo').forEach((logo) => {
      logo.src = theme === 'dark' ? logo.dataset.darkSrc : logo.dataset.lightSrc;
    });
  };

  applyTheme(initialTheme);

  const headerInner = document.querySelector('.header-inner');
  const menuToggle = document.querySelector('.menu-toggle');
  const themeToggle = document.createElement('button');
  themeToggle.type = 'button';
  themeToggle.className = 'theme-toggle';
  themeToggle.setAttribute('aria-label', initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.dataset.tooltip = initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  themeToggle.innerHTML = `<span class="theme-toggle-icon" aria-hidden="true">${initialTheme === 'dark' ? '☾' : '☀'}</span>`;

  themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-changing');
    applyTheme(nextTheme);
    themeToggle.setAttribute('aria-label', nextTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.dataset.tooltip = nextTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    themeToggle.querySelector('.theme-toggle-icon').textContent = nextTheme === 'dark' ? '☾' : '☀';
    try { localStorage.setItem('portfolio-theme', nextTheme); } catch (_) {}
    window.setTimeout(() => root.classList.remove('theme-changing'), 320);
  });

  if (headerInner) headerInner.appendChild(themeToggle);

  const siteNav = document.querySelector('.site-nav');

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuToggle.focus();
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
      siteNav.classList.toggle('is-open', willOpen);
      document.body.classList.toggle('menu-open', willOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });

    document.addEventListener('click', (event) => {
      if (menuToggle.getAttribute('aria-expanded') === 'true' && !siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu({ restoreFocus: true });
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  let dialogTrigger = null;
  document.querySelectorAll('.experience-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialog = document.getElementById(trigger.dataset.dialog);
      if (!dialog || typeof dialog.showModal !== 'function') return;
      if (trigger.classList.contains('gallery-trigger')) {
        const sourceImage = trigger.querySelector('img');
        const dialogImage = dialog.querySelector('.screenshot-dialog-image');
        const dialogTitle = dialog.querySelector('.screenshot-dialog-title');
        const dialogDescription = dialog.querySelector('.screenshot-description');
        if (!sourceImage || !dialogImage || !dialogTitle || !dialogDescription) return;
        dialogImage.src = sourceImage.currentSrc || sourceImage.src;
        dialogImage.alt = sourceImage.alt;
        dialogTitle.textContent = trigger.dataset.title || sourceImage.alt;
        dialogDescription.textContent = trigger.dataset.description || '';
      }
      dialogTrigger = trigger;
      dialog.showModal();
      document.body.classList.add('dialog-open');
      dialog.querySelector('.dialog-close')?.focus();
    });
    if (trigger.matches('.experience-row[role="button"]')) {
      trigger.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        trigger.click();
      });
    }
  });

  document.querySelectorAll('.experience-dialog').forEach((dialog) => {
    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.hidden && element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      dialogTrigger?.focus();
      dialogTrigger = null;
    });
  });

  const copyButton = document.querySelector('.copy-email');
  const copyStatus = document.querySelector('.copy-status');
  if (copyButton && copyStatus) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.email;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temporaryInput = document.createElement('textarea');
          temporaryInput.value = email;
          temporaryInput.setAttribute('readonly', '');
          temporaryInput.style.position = 'fixed';
          temporaryInput.style.opacity = '0';
          document.body.append(temporaryInput);
          temporaryInput.select();
          document.execCommand('copy');
          temporaryInput.remove();
        }
        copyStatus.textContent = 'Email copied.';
      } catch {
        copyStatus.textContent = 'Copy failed. Select the email address to copy it.';
      }
    });
  }

  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const subject = String(formData.get('subject') || 'Portfolio contact');
      const body = [
        `Name: ${String(formData.get('name') || '')}`,
        `Email: ${String(formData.get('email') || '')}`,
        '',
        String(formData.get('message') || '')
      ].join('\n');
      window.location.href = `mailto:nijbhavsar4433@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const updateBackToTop = () => { backToTop.hidden = window.scrollY < 500; };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
});
