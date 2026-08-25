---
layout: default
title: Gallery
permalink: /gallery/
---

{% assign gallery_files = site.static_files | where_exp: "file", "file.path contains '/assets/images/gallery/'" | sort: "name" %}
{% assign valid_extensions = ".jpg,.jpeg,.png,.webp,.gif,.JPG,.JPEG,.PNG,.WEBP,.GIF" | split: "," %}
{% assign gallery_count = 0 %}
{% for file in gallery_files %}
{% if valid_extensions contains file.extname %}
{% assign gallery_count = gallery_count | plus: 1 %}
{% endif %}
{% endfor %}

<section class="gallery-header">
  <p class="gallery-eyebrow">Gallery</p>
  <h1 class="gallery-title">A Few Moments</h1>
</section>

{% if gallery_count > 0 %}

  <div class="gallery-grid">
    {% for file in gallery_files %}
      {% if valid_extensions contains file.extname %}
        <figure class="gallery-item">
          <a href="{{ file.path | relative_url }}" class="gallery-item__link" data-gallery-trigger>
            <img
              src="{{ file.path | relative_url }}"
              alt="{{ file.basename | replace: '-', ' ' | replace: '_', ' ' | capitalize }}"
              loading="lazy"
              class="gallery-item__img"
            >
          </a>
        </figure>
      {% endif %}
    {% endfor %}
  </div>

  <div class="lightbox" id="lightbox" hidden>
    <button class="lightbox__close" type="button" aria-label="Close">&times;</button>
    <button class="lightbox__prev" type="button" aria-label="Previous image">&#8249;</button>
    <img src="" alt="" class="lightbox__img" id="lightbox-img">
    <button class="lightbox__next" type="button" aria-label="Next image">&#8250;</button>
  </div>

  <script src="{{ '/assets/js/gallery-lightbox.js' | relative_url }}" defer></script>

{% else %}

  <p class="gallery-empty">
    No images found in <code>assets/images/gallery/</code> yet. Drop some in and rebuild.
  </p>
{% endif %}
