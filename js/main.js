/*
 * vitormach.dev/blog — page behaviour.
 * Plain JavaScript, no dependencies. Everything here is progressive: with the
 * script blocked or broken the page stays readable and navigable.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- Theme -----------------------------------------------------------------
   * The initial theme was already applied by the inline script in <head>,
   * before first paint. Here we only handle the button and persistence.
   */
  var toggle = document.getElementById('theme-toggle');

  function currentTheme() {
    var explicit = root.getAttribute('data-theme');
    if (explicit) return explicit;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = currentTheme() === 'dark';
    toggle.setAttribute('aria-checked', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function applyTheme(next) {
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
    syncToggle();
  }

  /* The new theme spreads in a circle from the toggle: a View Transition with the
   * old snapshot underneath and the new one clipped by a growing circle. While it
   * runs, .is-theming turns CSS transitions off (they would animate from the old
   * colour inside the circle). Disqus reloads only after the circle finishes, so
   * the thread does not blank out mid-animation. Without the API, or with reduced
   * motion, the switch is instant as before. Same as vitormach.dev. */
  function switchTheme(next) {
    if (!document.startViewTransition || reduceMotion.matches) {
      applyTheme(next);
      reloadDisqus();
      return;
    }
    var r = toggle.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.classList.add('is-theming');
    var t = document.startViewTransition(function () { applyTheme(next); });
    t.ready.then(function () {
      root.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 800, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () { /* transition skipped: the theme is already applied */ });
    t.finished.catch(function () {}).then(function () {
      root.classList.remove('is-theming');
      reloadDisqus();
    });
  }

  if (toggle) {
    syncToggle();
    toggle.addEventListener('click', function () {
      switchTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  // If the visitor never chose a theme, follow the system preference live.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (!root.getAttribute('data-theme')) {
      syncToggle();
      reloadDisqus();
    }
  });

  /* --- Disqus theme ----------------------------------------------------------
   * Disqus picks light/dark from the text color it inherits when the thread
   * loads (dark text -> light scheme, light text -> dark scheme). It exposes no
   * way to restyle a live cross-origin iframe, so the only hook is DISQUS.reset,
   * which re-reads that color. It does reload the thread, so it only runs when a
   * thread is actually present, and after the theme attribute has been applied.
   */
  function reloadDisqus() {
    if (!window.DISQUS || typeof window.disqus_config !== 'function') return;
    try {
      window.DISQUS.reset({ reload: true, config: window.disqus_config });
    } catch (e) { /* thread not ready yet */ }
  }

  /* --- Mobile menu ----------------------------------------------------------- */
  var burger = document.getElementById('nav-burger');
  var links = document.getElementById('nav-links');
  var backdrop = document.getElementById('nav-backdrop');

  function setMenu(open) {
    if (!burger || !links) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    links.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (backdrop) backdrop.classList.toggle('is-open', open);
    if (open) {
      var first = links.querySelector('a');
      if (first) first.focus();
    }
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
  }
  if (backdrop) backdrop.addEventListener('click', function () { setMenu(false); });
  if (links) {
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && burger && burger.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });

  /* --- Image viewer ------------------------------------------------------------
   * Post images are links to the image file (.post-image > a > img); with JS a
   * click opens the <dialog> #lightbox from _layouts/post.html instead. The image
   * flies from the post to the centre in a View Transition (the name
   * 'lightbox-photo' moves from the post image to the big one inside the
   * transition) and back on close. The viewer shows the same file the post
   * already loaded, at up to its natural size: nothing new is downloaded.
   * Without the API or with reduced motion it simply fades in.
   */
  var lightbox = document.getElementById('lightbox');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.post-image a[href] > img'));

  if (lightbox && shots.length && typeof lightbox.showModal === 'function') {
    var lbImg = lightbox.querySelector('.lightbox__img');
    var lbText = lightbox.querySelector('.lightbox__text');
    var lbCount = lightbox.querySelector('.lightbox__count');
    var lbSource = lightbox.querySelector('.lightbox__source');
    var lbCaption = lightbox.querySelector('.lightbox__caption');
    var lbPrev = lightbox.querySelector('.lightbox__nav--prev');
    var lbNext = lightbox.querySelector('.lightbox__nav--next');
    var lbCurrent = 0;
    var lbBusy = false;
    var noop = function () {};
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var canMorph = function () { return !!document.startViewTransition && !reduceMotion.matches; };
    var onScreen = function (el) {
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth;
    };

    lbPrev.hidden = lbNext.hidden = shots.length < 2;

    function size(w, h) {
      if (!w || !h) return;
      lightbox.style.setProperty('--ar', (w / h).toFixed(4));
      lightbox.style.setProperty('--nw', w + 'px');
    }

    function fill(i) {
      var img = shots[i];
      var caption = img.closest('.post-image').querySelector('.post-image-caption');
      lbCurrent = i;
      size(img.naturalWidth, img.naturalHeight);
      lbImg.src = img.parentNode.href;
      lbImg.alt = img.alt;
      lbText.textContent = caption ? caption.textContent.replace(/\s+/g, ' ').trim() : '';
      lbCount.textContent = shots.length > 1 ? two(i + 1) + ' / ' + two(shots.length) : '';
      lbSource.href = img.parentNode.href;
      // the caption height feeds the image size, so the pair always fits
      lightbox.style.setProperty('--lb-cap', (lbCaption.offsetHeight + 16) + 'px');
      return lbImg.decode().then(function () {
        size(lbImg.naturalWidth, lbImg.naturalHeight);
        lightbox.style.setProperty('--lb-cap', (lbCaption.offsetHeight + 16) + 'px');
      }, noop);
    }

    function morph(update, done) {
      lbBusy = true;
      root.classList.add('is-viewing');
      var t = document.startViewTransition(update);
      t.finished.catch(noop).then(function () {
        root.classList.remove('is-viewing');
        lbBusy = false;
        if (done) done();
      });
    }

    function show() {
      document.body.classList.add('is-locked');
      lightbox.showModal();
    }

    function openShot(i) {
      if (lbBusy) return;
      var img = shots[i];
      if (!canMorph() || !onScreen(img)) {
        lightbox.classList.add('lightbox--fade');
        show();
        fill(i);
        return;
      }
      lightbox.classList.remove('lightbox--fade');
      img.style.viewTransitionName = 'lightbox-photo';
      morph(function () {
        img.style.viewTransitionName = '';
        lbImg.style.viewTransitionName = 'lightbox-photo';
        show();
        return fill(i);
      }, function () { lbImg.style.viewTransitionName = ''; });
    }

    function step(dir) {
      if (lbBusy || shots.length < 2) return;
      var i = (lbCurrent + dir + shots.length) % shots.length;
      if (!canMorph()) { fill(i); return; }
      lbImg.style.viewTransitionName = 'lightbox-photo';
      morph(function () { return fill(i); }, function () { lbImg.style.viewTransitionName = ''; });
    }

    function closeShot() {
      if (lbBusy || !lightbox.open) return;
      var img = shots[lbCurrent];
      var hide = function () { lightbox.close(); };
      if (!canMorph() || !onScreen(img)) { hide(); return; }
      lbImg.style.viewTransitionName = 'lightbox-photo';
      morph(function () {
        lbImg.style.viewTransitionName = '';
        hide();
        img.style.viewTransitionName = 'lightbox-photo';
        img.parentNode.focus({ preventScroll: true });
      }, function () { img.style.viewTransitionName = ''; });
    }

    shots.forEach(function (img, i) {
      img.parentNode.addEventListener('click', function (e) {
        // ctrl/cmd/shift-click still opens the file in a tab
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        openShot(i);
      });
    });

    // Esc fires 'cancel' on the <dialog>; swap it for the animated close. If the
    // browser closes it anyway (repeated Esc), 'close' tidies up.
    lightbox.addEventListener('cancel', function (e) { e.preventDefault(); closeShot(); });
    lightbox.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      lbImg.style.viewTransitionName = '';
    });
    lightbox.querySelector('.lightbox__close').addEventListener('click', closeShot);
    lbPrev.addEventListener('click', function () { step(-1); });
    lbNext.addEventListener('click', function () { step(1); });
    // a click on the veil (outside the image, caption and buttons) closes
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeShot(); });
    lightbox.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });

    // horizontal swipe on touch
    var swipeX = null;
    var swipeY = null;
    lightbox.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      swipeX = e.clientX; swipeY = e.clientY;
    });
    lightbox.addEventListener('pointerup', function (e) {
      if (swipeX === null) return;
      var dx = e.clientX - swipeX;
      var dy = e.clientY - swipeY;
      swipeX = swipeY = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    });
    lightbox.addEventListener('pointercancel', function () { swipeX = swipeY = null; });
  }

  /* --- Navbar shadow --------------------------------------------------------- */
  var nav = document.querySelector('.nav');
  var sentinel = document.querySelector('.nav-sentinel');

  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    }).observe(sentinel);
  }
})();
