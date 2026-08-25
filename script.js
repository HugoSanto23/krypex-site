/* =========================================================
   KRYPEX — JavaScript principal
   1. Troca de idioma PT / EN
   2. Menu mobile
   3. Destaque do link ativo na navegação (scrollspy)
   ========================================================= */

(function () {
  'use strict';

  var root = document.documentElement;

  /* -------------------------------------------------------
     1. TROCA DE IDIOMA
     Muda o atributo data-lang no <html>. O CSS trata do resto
     (esconde .lang-en ou .lang-pt conforme o idioma ativo).
     A escolha fica guardada no browser do visitante.
     ------------------------------------------------------- */
  var btnPt = document.getElementById('btnPt');
  var btnEn = document.getElementById('btnEn');

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);

    btnPt.setAttribute('aria-pressed', String(lang === 'pt'));
    btnEn.setAttribute('aria-pressed', String(lang === 'en'));

    try {
      localStorage.setItem('krypex-lang', lang);
    } catch (e) {
      /* Modo privado ou cookies bloqueados — ignorar sem partir a página. */
    }
  }

  // Repõe o idioma escolhido da última visita, se existir.
  try {
    var saved = localStorage.getItem('krypex-lang');
    if (saved === 'pt' || saved === 'en') {
      setLang(saved);
    }
  } catch (e) {
    /* ignorar */
  }

  btnPt.addEventListener('click', function () { setLang('pt'); });
  btnEn.addEventListener('click', function () { setLang('en'); });

  /* -------------------------------------------------------
     2. MENU MOBILE
     ------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Fecha o menu depois de clicar num link.
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* -------------------------------------------------------
     3. SCROLLSPY — sublinha o link da secção visível
     ------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var sections = document.querySelectorAll('main section[id]');
    var navAnchors = document.querySelectorAll('.nav-links a');

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var id = entry.target.getAttribute('id');
        navAnchors.forEach(function (anchor) {
          anchor.classList.toggle('active', anchor.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { spy.observe(section); });
  }
})();
