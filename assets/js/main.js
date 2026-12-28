/* ==========================================================================
   MAIR · sketch behaviour: sticky header, mobile nav, lead-form tabs,
   simple validation, reveal-on-scroll. No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var HEADER_OFFSET = 60;
  var header = document.getElementById('site-header');
  var burger = document.getElementById('burger');
  var mobileNav = document.getElementById('mobile-nav');
  var mobileClose = document.getElementById('mobile-close');

  /* --- Sticky header -------------------------------------------------- */
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > HEADER_OFFSET);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* --- Mobile navigation ---------------------------------------------- */
  function setMobileNav(open) {
    if (!mobileNav) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('is-locked', open);
    if (open && mobileClose) mobileClose.focus();
  }

  if (burger) burger.addEventListener('click', function () { setMobileNav(true); });
  if (mobileClose) mobileClose.addEventListener('click', function () { setMobileNav(false); });

  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMobileNav(false); });
    });
  }

  /* --- Lead form tabs -------------------------------------------------- */
  var tabs = document.querySelectorAll('.lead-form__tab');
  var panels = document.querySelectorAll('.lead-form__panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.getAttribute('data-tab');

      tabs.forEach(function (item) {
        var active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-form') !== name;
      });
    });
  });

  /* --- Lead forms (sketch only: nothing is sent to a server) ----------- */
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var forms = document.querySelectorAll('.lead-form__panel, form.form-grid');

  forms.forEach(function (form) {
    var status = form.querySelector('.lead-form__status, .form-status');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var fields = form.querySelectorAll('[required]');
      var firstInvalid = null;

      fields.forEach(function (field) {
        var value = field.type === 'checkbox' ? field.checked : field.value.trim();
        var valid = field.type === 'checkbox' ? value : value.length > 0;

        if (valid && field.type === 'email') {
          valid = EMAIL_PATTERN.test(field.value.trim());
        }

        field.classList.toggle('is-invalid', !valid);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        if (status) {
          status.textContent = 'Заполните обязательные поля, чтобы мы могли связаться с вами.';
          status.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      if (status) {
        status.textContent = 'Спасибо! Заявка отправлена — инженер свяжется с вами в рабочее время.';
        status.classList.remove('is-error');
      }
      form.reset();
    });

    // Снимаем подсветку ошибки, как только пользователь начал исправлять поле
    form.addEventListener('input', function (event) {
      var field = event.target;
      if (field && field.classList) field.classList.remove('is-invalid');
    });
  });

  /* --- Reveal on scroll ------------------------------------------------ */
  var revealTargets = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealTargets.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealTargets.forEach(function (target) { observer.observe(target); });
  } else {
    revealTargets.forEach(function (target) { target.classList.add('is-visible'); });
  }
})();
