---
layout: default
title: Portfolio
permalink: /portfolio/
projects:
  - name: roofinginri.com
    url: https://roofinginri.com/
    category: WordPress
  - name: patientflowsolutions.com
    url: https://patientflowsolutions.com/
    category: WordPress
  - name: kat-transport.fr
    url: https://kat-transport.fr/
    category: WordPress
  - name: ajrichtherapy.com
    url: https://ajrichtherapy.com/
    category: WordPress
  - name: yourthinkingmind.com
    url: https://yourthinkingmind.com/
    category: WordPress
  - name: hitechistubd.com
    url: https://hitechistubd.com/
    category: WordPress
  - name: mypropertymaster.com
    url: https://mypropertymaster.com/
    category: WordPress
  - name: vi-media.ca
    url: https://vi-media.ca/
    category: WordPress
  - name: 360capgroup.com
    url: https://www.360capgroup.com/
    category: WordPress
  - name: bluecatcleaning.com
    url: https://bluecatcleaning.com/
    category: WordPress
  - name: elwoodbathers.com
    url: https://elwoodbathers.com/
    category: WordPress
  - name: Content from WP
    url: https://wp-next-headless.vercel.app/
    category: Headless WordPress
  - name: The Biocode System
    url: https://www.thebiocodesystem.com/
    category: Next.js
  - name: Interior Design – Umally
    url: https://interiordesignumally.vercel.app/
    category: Next.js
  - name: Nova Peptide
    url: https://novapep.netlify.app/
    category: Astro
  - name: Jess Sims – Author
    url: https://imjesssims.vercel.app/
    category: Astro
  - name: Carol Silbergeld – Therapist
    url: https://carolsilbergeld.vercel.app/
    category: Astro
  - name: Empowerhouse Group – Behavioral Coaching
    url: https://biocodesys.netlify.app/
    category: Astro
  - name: Speed Up – Website Optimization Service
    url: https://speedup-iota.vercel.app/
    category: Astro
---

<section class="portfolio-header">
  <p class="portfolio-eyebrow">Selected Work</p>
  <h1 class="portfolio-title">Portfolio</h1>
  <p class="portfolio-intro">
    A collection of WordPress, headless WordPress, Next.js and Astro builds —
    live sites for real clients across industries.
  </p>
</section>

<div class="portfolio-filters" role="group" aria-label="Filter projects by category">
  <button class="filter-btn is-active" data-filter="all" type="button" aria-pressed="true">
    All <span class="filter-count">{{ page.projects.size }}</span>
  </button>
  {% assign categories = page.projects | map: "category" | uniq %}
  {% for cat in categories %}
    {% assign slug = cat | slugify %}
    {% assign count = page.projects | where: "category", cat | size %}
    <button class="filter-btn" data-filter="{{ slug }}" type="button" aria-pressed="false">
      {{ cat }} <span class="filter-count">{{ count }}</span>
    </button>
  {% endfor %}
</div>

<div class="portfolio-grid" id="portfolio-grid">
  {% for project in page.projects %}
    {% assign slug = project.category | slugify %}
    <article class="project-card" data-category="{{ slug }}">
      <div class="project-card__tag tag--{{ slug }}">
        <span class="project-card__dot"></span>
        {{ project.category }}
      </div>
      <h2 class="project-card__name">{{ project.name }}</h2>
      <a href="{{ project.url }}" class="project-card__link" target="_blank" rel="noreferrer noopener">
        Visit site <span aria-hidden="true">↗</span>
      </a>
    </article>
  {% endfor %}
</div>

<p class="portfolio-empty" id="portfolio-empty" hidden>No projects in this category yet.</p>

{% include cta.html %}
