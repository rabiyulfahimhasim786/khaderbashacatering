/* =============================================================
   Khader Basha Catering – site script (vanilla JS, no dependencies)
   ============================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '919841998748';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function waLink(text) { return WA_BASE + '?text=' + encodeURIComponent(text); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  document.addEventListener('DOMContentLoaded', function () {
    initYear();
    initNav();
    initActiveNav();
    initReveal();
    initMenuNav();
    initOrderButtons();
    initForms();
  });

  /* ---------- footer year ---------- */
  function initYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- mobile navigation ---------- */
  function initNav() {
    var btn = $('#hamburger');
    var links = $('#navLinks');
    if (!btn || !links) return;

    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    var mq = window.matchMedia('(max-width: 900px)');

    function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
    function open() {
      links.classList.add('open'); overlay.classList.add('active');
      btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', 'Close navigation menu');
      document.body.style.overflow = 'hidden';
      var first = $('a', links); if (first) first.focus();
    }
    function close(returnFocus) {
      links.classList.remove('open'); overlay.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
      if (returnFocus) btn.focus();
    }

    btn.addEventListener('click', function () { isOpen() ? close(false) : open(); });
    overlay.addEventListener('click', function () { close(true); });
    $$('a', links).forEach(function (a) { a.addEventListener('click', function () { close(false); }); });

    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { close(true); return; }
      if (e.key === 'Tab') { /* keep focus inside the open menu */
        var f = [btn].concat($$('a', links));
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    var onChange = function () { if (!mq.matches && isOpen()) close(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- active nav state (also keeps aria-current correct) ---------- */
  function initActiveNav() {
    var path = window.location.pathname.split('/').pop() || 'index.html';
    $$('#navLinks a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === path) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- menu category nav highlight ---------- */
  function initMenuNav() {
    var nav = $('.menu-nav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var map = {};
    $$('a[href^="#"]', nav).forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          $$('a', nav).forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
          map[en.target.id].classList.add('is-active');
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- WhatsApp order buttons ---------- */
  function orderMessage(product, quantity) {
    return 'Hello Khader Basha Catering,\n\nI would like to order:\nProduct: ' + product +
      '\nQuantity: ' + quantity + '\n\nPlease confirm availability and delivery details.';
  }

  function updateOrderLink(scope) {
    var link = $('[data-order]', scope);
    if (!link) return;
    var qtyInput = $('.qty input', scope);
    var serving = $('select[data-serving]', scope);
    var qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
    if (!qty || qty < 1) qty = 1;
    if (qty > 99) qty = 99;
    var unit = link.getAttribute('data-unit') || '';
    var q = String(qty);
    if (unit) q += ' ' + unit + (qty > 1 ? 's' : '');
    if (serving && serving.value) q += ' (' + serving.value + ')';
    link.setAttribute('href', waLink(orderMessage(link.getAttribute('data-product'), q)));
  }

  function initOrderButtons() {
    $$('[data-order-scope]').forEach(function (scope) {
      var input = $('.qty input', scope);
      var minus = $('[data-qty-minus]', scope);
      var plus = $('[data-qty-plus]', scope);
      var serving = $('select[data-serving]', scope);
      function clamp() {
        var v = parseInt(input.value, 10);
        if (!v || v < 1) v = 1; if (v > 99) v = 99;
        input.value = v; updateOrderLink(scope);
      }
      if (input) {
        input.addEventListener('input', function () { updateOrderLink(scope); });
        input.addEventListener('change', clamp);
      }
      if (minus) minus.addEventListener('click', function () { input.value = Math.max(1, (parseInt(input.value, 10) || 1) - 1); updateOrderLink(scope); });
      if (plus) plus.addEventListener('click', function () { input.value = Math.min(99, (parseInt(input.value, 10) || 1) + 1); updateOrderLink(scope); });
      if (serving) serving.addEventListener('change', function () { updateOrderLink(scope); });
      updateOrderLink(scope);
    });
  }

  /* ---------- forms → WhatsApp ---------- */
  function cleanPhone(v) {
    var d = String(v).replace(/[^\d]/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) d = d.slice(2);
    if (d.length === 11 && d.indexOf('0') === 0) d = d.slice(1);
    return d;
  }

  var validators = {
    name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'; },
    phone: function (v) { return /^[6-9]\d{9}$/.test(cleanPhone(v)) ? '' : 'Please enter a valid 10-digit mobile number.'; },
    email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
    enquiry: function (v) { return v ? '' : 'Please choose an enquiry type.'; },
    event: function (v) { return v ? '' : 'Please choose an event type.'; },
    date: function (v) {
      if (!v) return 'Please choose the event date.';
      var d = new Date(v + 'T00:00:00'), t = new Date(); t.setHours(0, 0, 0, 0);
      return d >= t ? '' : 'Event date cannot be in the past.';
    },
    venue: function (v) { return v.trim().length >= 3 ? '' : 'Please enter the venue or area.'; },
    guests: function (v) { var n = parseInt(v, 10); return n >= 1 && n <= 100000 && String(n) === String(v).trim() ? '' : 'Please enter the approximate number of guests.'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'; }
  };

  function setError(field, msg) {
    var err = document.getElementById(field.id + '-error');
    if (err) err.textContent = msg;
    if (msg) { field.setAttribute('aria-invalid', 'true'); } else { field.removeAttribute('aria-invalid'); }
  }

  function buildMessage(kind, f) {
    var L = [];
    if (kind === 'catering') {
      L.push('Hello Khader Basha Catering,', '', 'I would like a catering quote.', '');
      L.push('Name: ' + f.name.trim());
      L.push('Mobile: ' + cleanPhone(f.phone));
      L.push('Event type: ' + f.event);
      L.push('Event date: ' + f.date);
      L.push('Venue / location: ' + f.venue.trim());
      L.push('Number of guests: ' + f.guests);
      L.push('Food preferences: ' + (f.food.length ? f.food.join(', ') : 'Not specified'));
      if (f.notes && f.notes.trim()) L.push('Additional requirements: ' + f.notes.trim());
    } else {
      L.push('Hello Khader Basha Catering,', '');
      L.push('Name: ' + f.name.trim());
      L.push('Phone: ' + cleanPhone(f.phone));
      if (f.email && f.email.trim()) L.push('Email: ' + f.email.trim());
      L.push('Enquiry type: ' + f.enquiry);
      L.push('', 'Message:', f.message.trim());
    }
    return L.join('\n');
  }

  function initForms() {
    $$('form[data-wa-form]').forEach(function (form) {
      var kind = form.getAttribute('data-wa-form');
      var status = $('[data-form-status]', form);
      var dateInput = $('input[type="date"]', form);
      if (dateInput) {
        var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
        dateInput.min = t.toISOString().slice(0, 10);
      }

      function say(html, isError) {
        if (!status) return;
        status.className = 'form-status' + (isError ? ' error' : '');
        status.innerHTML = '';
        if (typeof html === 'string') { status.textContent = html; return; }
        status.appendChild(html);
      }

      $$('[data-validate]', form).forEach(function (field) {
        field.addEventListener('input', function () { if (field.getAttribute('aria-invalid')) setError(field, validators[field.getAttribute('data-validate')](field.value)); });
        field.addEventListener('change', function () { if (field.getAttribute('aria-invalid')) setError(field, validators[field.getAttribute('data-validate')](field.value)); });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstBad = null;
        $$('[data-validate]', form).forEach(function (field) {
          var msg = validators[field.getAttribute('data-validate')](field.value);
          setError(field, msg);
          if (msg && !firstBad) firstBad = field;
        });
        if (firstBad) {
          say('Please fix the highlighted fields and try again.', true);
          firstBad.focus();
          return;
        }

        var val = function (n) { var el = form.elements[n]; return el ? el.value : ''; };
        var data = {
          name: val('name'), phone: val('phone'), email: val('email'), enquiry: val('enquiry'),
          message: val('message'), event: val('event'), date: val('date'), venue: val('venue'),
          guests: val('guests'), notes: val('notes'),
          food: $$('input[name="food"]:checked', form).map(function (c) { return c.value; })
        };
        var url = waLink(buildMessage(kind, data));

        /* Hand off to WhatsApp. We only say so once the handoff has really been attempted. */
        var w = null;
        try { w = window.open(url, '_blank', 'noopener'); } catch (err) { w = null; }
        var box = document.createElement('span');
        if (w) {
          box.appendChild(document.createTextNode('WhatsApp is opening with your details. Please press Send in WhatsApp to deliver your enquiry. If it did not open, '));
        } else {
          box.appendChild(document.createTextNode('Your browser blocked the WhatsApp window. Your enquiry has not been sent yet. '));
        }
        var a = document.createElement('a');
        a.href = url; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = w ? 'tap here to open WhatsApp.' : 'Tap here to open WhatsApp.';
        box.appendChild(a);
        say(box, !w);
      });
    });
  }
})();
