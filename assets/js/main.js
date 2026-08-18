// Header navbar

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-site-nav]");
  var header = document.querySelector("[data-site-header]");

  if (!toggle || !nav || !header) return;

  var focusableSelector = "a[href]";
  var mobileBreakpoint = 768;

  function openNav() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    var firstLink = nav.querySelector(focusableSelector);
    if (firstLink) firstLink.focus();
  }

  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  function isNavOpen() {
    return nav.classList.contains("is-open");
  }

  toggle.addEventListener("click", function () {
    isNavOpen() ? closeNav() : openNav();
  });

  // Close on link click (mobile) so navigating actually dismisses the menu
  nav.querySelectorAll(focusableSelector).forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= mobileBreakpoint) closeNav();
    });
  });

  // Close on outside click
  document.addEventListener("click", function (e) {
    if (isNavOpen() && !nav.contains(e.target) && !toggle.contains(e.target)) {
      closeNav();
    }
  });

  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isNavOpen()) {
      closeNav();
      toggle.focus();
    }
  });

  // Reset state if window is resized past the breakpoint while open
  window.addEventListener("resize", function () {
    if (window.innerWidth > mobileBreakpoint && isNavOpen()) {
      closeNav();
    }
  });
});

// Homepage Hero section
/**
 * Hero background — slow-drifting geometric outlines (triangles + hexagons).
 * Save as assets/js/hero.js
 *
 * - Reads its two colors from the --hero-shape-color CSS custom properties
 *   set on .hero in _hero.scss, so palette changes stay in one place.
 * - Respects prefers-reduced-motion: draws a single static frame instead
 *   of animating.
 * - Pauses the animation loop when the tab isn't visible.
 */
(function () {
  var canvas = document.getElementById("hero-canvas");
  if (!canvas || !canvas.getContext) return;

  var hero = canvas.closest(".hero") || canvas.parentElement;
  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var shapes = [];
  var rafId = null;

  var SHAPE_COUNT_DESKTOP = 22;
  var SHAPE_COUNT_MOBILE = 12;

  function getColors() {
    var styles = getComputedStyle(hero);
    return {
      a: styles.getPropertyValue("--hero-shape-color").trim() || "#2563eb",
      b: styles.getPropertyValue("--hero-shape-color-alt").trim() || "#60a5fa",
    };
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function makeShape() {
    var sides = Math.random() > 0.5 ? 3 : 6;
    return {
      x: randomBetween(0, width),
      y: randomBetween(0, height),
      size: randomBetween(18, 60),
      sides: sides,
      rotation: randomBetween(0, Math.PI * 2),
      rotationSpeed: randomBetween(-0.0025, 0.0025),
      vx: randomBetween(-0.12, 0.12),
      vy: randomBetween(-0.18, -0.05), // gentle upward drift
      opacity: randomBetween(0.08, 0.22),
      useAlt: Math.random() > 0.5,
    };
  }

  function buildShapes() {
    var count = width < 700 ? SHAPE_COUNT_MOBILE : SHAPE_COUNT_DESKTOP;
    shapes = [];
    for (var i = 0; i < count; i++) {
      shapes.push(makeShape());
    }
  }

  function resize() {
    var rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildShapes();
  }

  function drawPolygon(shape, colors) {
    var angleStep = (Math.PI * 2) / shape.sides;
    ctx.beginPath();
    for (var i = 0; i <= shape.sides; i++) {
      var angle = shape.rotation + i * angleStep;
      var px = shape.x + Math.cos(angle) * shape.size;
      var py = shape.y + Math.sin(angle) * shape.size;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    ctx.strokeStyle = shape.useAlt ? colors.b : colors.a;
    ctx.globalAlpha = shape.opacity;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function step(colors) {
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < shapes.length; i++) {
      var shape = shapes[i];

      if (!reduceMotion) {
        shape.x += shape.vx;
        shape.y += shape.vy;
        shape.rotation += shape.rotationSpeed;

        // wrap around edges with a little padding
        var pad = shape.size * 1.5;
        if (shape.y < -pad) shape.y = height + pad;
        if (shape.x < -pad) shape.x = width + pad;
        if (shape.x > width + pad) shape.x = -pad;
      }

      drawPolygon(shape, colors);
    }

    ctx.globalAlpha = 1;
  }

  function loop() {
    step(getColors());
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (rafId) return;
    if (reduceMotion) {
      step(getColors()); // single static frame
      return;
    }
    loop();
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      if (!rafId && !reduceMotion) step(getColors());
    }, 150);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  resize();
  start();
})();

// portfolio
/**
 * Portfolio filter
 * Filters .project-card elements inside #portfolio-grid based on the
 * data-filter value of the clicked .filter-btn, matching it against
 * each card's data-category attribute.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var filterButtons = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll(".project-card");
    var emptyMessage = document.getElementById("portfolio-empty");

    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");
        setActiveButton(button);
        applyFilter(filter);
      });
    });

    function setActiveButton(activeButton) {
      filterButtons.forEach(function (button) {
        var isActive = button === activeButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }

    function applyFilter(filter) {
      var visibleCount = 0;

      cards.forEach(function (card) {
        var matches =
          filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !matches;
        if (matches) visibleCount++;
      });

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount !== 0;
      }
    }
  });
})();
