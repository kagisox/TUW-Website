/* The Unfinished Work — shared chrome: nav + footer, mobile menu, reveal.
   Each page sets <body data-page="..."> to mark the active nav item. */
(function () {
  var PAGES = [
    { id: 'argument',   label: 'The Argument',          href: 'the-argument.html' },
    { id: 'machine',    label: 'The Representation System', href: 'representation-system.html' },
    { id: 'gatherings', label: 'Gatherings',            href: 'gatherings.html' },
    { id: 'lens',       label: 'The Lens',               href: 'lens.html' },
    { id: 'resources',  label: 'Resources',             href: 'resources.html' },
    { id: 'about',      label: 'About',                 href: 'about.html' },
    { id: 'support',    label: 'Support',               href: 'support.html' }
  ];

  function nav(active) {
    var links = PAGES.map(function (p) {
      return '<a class="nav__link' + (p.id === active ? ' is-active' : '') + '" href="' + p.href + '">' + p.label + '</a>';
    }).join('');
    var mlinks = '<a href="index.html">Home</a>' + PAGES.map(function (p) {
      return '<a href="' + p.href + '">' + p.label + '</a>';
    }).join('');
    return ''
      + '<header class="nav">'
      +   '<div class="nav__inner">'
      +     '<a class="brand" href="index.html" aria-label="The Unfinished Work — home">'
      +       '<img class="brand__mark" src="../assets/logo/tuw-mark.svg" alt="" width="46" height="31">'
      +       '<span class="brand__name">The Unfinished Work</span>'
      +     '</a>'
      +     '<nav class="nav__links">' + links
      +       '<a class="btn btn--accent btn--sm nav__cta" href="index.html#join">Join a Gathering</a>'
      +     '</nav>'
      +     '<button class="nav__burger" aria-label="Menu" aria-expanded="false">'
      +       '<span data-icon="list" data-size="26"></span>'
      +     '</button>'
      +   '</div>'
      +   '<div class="nav__mobile">' + mlinks
      +     '<a class="btn btn--accent nav__cta" href="index.html#join" style="margin-top:14px;text-align:center;justify-content:center">Join a Gathering</a>'
      +   '</div>'
      + '</header>';
  }

  function footer() {
    var cols = [
      ['Understand', [['The Argument', 'the-argument.html'], ['What\u2019s broken', 'index.html#broken'], ['How it works', 'index.html#machine'], ['The Lens', 'lens.html']]],
      ['Take part', [['Join a Gathering', 'index.html#join'], ['Start a Gathering', 'gatherings.html#host'], ['Donate', 'support.html']]],
      ['About', [['Who we are', 'about.html'], ['Contact', 'support.html#contact'], ['Newsletter', 'index.html#join']]]
    ];
    var colHtml = cols.map(function (c) {
      return '<div class="foot__col"><h4>' + c[0] + '</h4>' + c[1].map(function (l) {
        return '<a href="' + l[1] + '">' + l[0] + '</a>';
      }).join('') + '</div>';
    }).join('');
    return ''
      + '<footer class="foot">'
      +   '<div class="foot__inner">'
      +     '<div class="foot__grid">'
      +       '<div>'
      +         '<a class="brand" href="index.html"><img class="brand__mark" src="../assets/logo/tuw-mark-reversed.svg" alt="" width="50" height="33">'
      +           '<span class="brand__name" style="font-family:var(--font-display);font-size:18px;color:var(--cream)">The Unfinished Work</span></a>'
      +         '<p class="foot__q">"…the unfinished work which they who fought here have thus far so nobly advanced."'
      +           '<span>— Abraham Lincoln, Gettysburg, 1863</span></p>'
      +       '</div>'
      +       colHtml
      +     '</div>'
      +     '<div class="foot__bar">'
      +       '<span>Strictly nonpartisan \u2014 we work on the rules of the game, not the players.</span>'
      +       '<span>\u00a9 2026 The Unfinished Work \u00b7 A 501(c)(3) civic organization</span>'
      +     '</div>'
      +   '</div>'
      + '</footer>';
  }

  function mount() {
    var active = document.body.getAttribute('data-page') || '';
    var navSlot = document.getElementById('site-nav');
    var footSlot = document.getElementById('site-footer');
    if (navSlot) navSlot.outerHTML = nav(active);
    if (footSlot) footSlot.outerHTML = footer();

    if (window.TUWicons) window.TUWicons();

    // mobile menu
    var burger = document.querySelector('.nav__burger');
    var mobile = document.querySelector('.nav__mobile');
    if (burger && mobile) {
      burger.addEventListener('click', function () {
        var open = mobile.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.querySelector('[data-icon]').setAttribute('data-icon', open ? 'x' : 'list');
        burger.querySelector('[data-icon]').removeAttribute('data-done');
        if (window.TUWicons) window.TUWicons(burger);
      });
    }

    // (scroll-reveal removed — content is always visible for robustness)
  }

  if (document.readyState !== 'loading') mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
