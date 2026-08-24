---
layout: default
title: Home
---

<section class="hero" id="hero">
  <canvas class="hero__canvas" id="hero-canvas" aria-hidden="true"></canvas>

  <div class="hero__inner">
    <div class="hero__content">
      <p class="hero__eyebrow">Jekyll Specialist &middot; Web Developer</p>

      <h1 class="hero__heading">
        Web Developer with 10+ Years of Experience
        <span class="hero__heading-accent">— Expert in Jekyll</span>
      </h1>

      <p class="hero__description">
        Get the best web design &amp; development services at an affordable cost.
        I build stunning, high-performing websites to grow your business.
      </p>

      <p class="hero__muted">Mobile-responsive, SEO-friendly &amp; high-performing</p>

      <div class="hero__actions">
        <a href="{{ '/portfolio/' | relative_url }}" class="hero__btn hero__btn--primary">View My Work</a>
        <a href="{{ '/contact/' | relative_url }}" class="hero__btn hero__btn--ghost">Get in Touch</a>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__frame">
        <img
        src="{{ '/assets/images/headshot.jpg' | relative_url }}"
        alt="Portrait of Shihab Ul Hoque, web developer"
        class="hero\_\_photo"
        width="420"
        height="420"
        loading="eager"
        fetchpriority="high"
        >
      </div>

      <div class="hero__badge">
        <span class="hero__badge-number">10+</span>
        <span class="hero__badge-label">Years Exp.</span>
      </div>
    </div>

  </div>
</section>

<section class="stats-cta"> 
  <div class="stats-cta__inner">
    <h2 class="stats-cta__heading">
      I've built <span class="stats-cta__highlight">500+</span> websites
    </h2>
    <p class="stats-cta__description">
      From fast, no-nonsense WordPress builds to headless setups powered by
      Next.js and Astro — I've shipped sites across dozens of industries for
      clients who just needed something that works, loads fast, and looks
      sharp. Real projects, real launches, real results.
    </p>
      <a href="{{ '/portfolio/' | relative_url }}" class="stats-cta__cta">
        See My Portfolio <span aria-hidden="true">→</span>
      </a>
  </div>
</section>

{% include about.html %}
{% include cta.html %}
