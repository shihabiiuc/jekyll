---
layout: default
title: Blog
permalink: /blog/
---

<section class="blog-index">
  <div class="container blog-index-inner">
    <header class="blog-index-header">
      <h1>Blog</h1>
      <p class="blog-index-subtitle">Notes on freelancing, web development, and building things.</p>
    </header>

    {% if site.posts.size > 0 %}
      <div class="post-list">
        {% for post in site.posts %}
          <article class="post-card">
            {% if post.image %}
              <a href="{{ post.url | relative_url }}" class="post-card-image">
                <img
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.title | escape }}"
                  width="400"
                  height="240"
                  loading="lazy"
                />
              </a>
            {% endif %}

            <div class="post-card-body">
              <p class="post-card-date">{{ post.date | date: "%B %d, %Y" }}</p>

              <h2 class="post-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h2>

              <p class="post-card-excerpt">{{ post.excerpt | strip_html | truncatewords: 30 }}</p>

              <a href="{{ post.url | relative_url }}" class="post-card-link">Read more &rarr;</a>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p class="blog-index-empty">No posts yet — check back soon.</p>
    {% endif %}

  </div>
</section>
