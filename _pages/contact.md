---
layout: page
permalink: /contact/
title: Contact
nav: true
nav_order: 6

# ---- Edit contact details here -------------------------------------------
email: ttuma@hawaii.edu
address:
  - Trevor T. Tuma, PhD
  - Department of Native Hawaiian Health
  - John A. Burns School of Medicine
  - Medical Education Building
  - 651 Ilalo Street
  - Honolulu, Hawaiʻi 96813
map_query: John A. Burns School of Medicine, 651 Ilalo St, Honolulu, HI 96813
# ---------------------------------------------------------------------------
---

<div class="contact-grid">
  <div>
    <h2>Email</h2>
    <p><a href="mailto:{{ page.email }}">{{ page.email }}</a></p>

    <h2>Mailing address</h2>
    <address>
      {% for line in page.address %}{{ line }}{% unless forloop.last %}<br>{% endunless %}{% endfor %}
    </address>

    <h2>Profiles</h2>
    <ul class="plain-list">
      <li><a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar</a></li>
      <li><a href="https://orcid.org/{{ site.data.socials.orcid_id }}">ORCID</a></li>
      {% if site.data.socials.linkedin_username %}<li><a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}">LinkedIn</a></li>{% endif %}
      <li><a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a></li>
    </ul>
  </div>

  <div class="map">
    <iframe
      title="Map of {{ page.map_query }}"
      src="https://www.google.com/maps?q={{ page.map_query | url_encode }}&amp;output=embed"
      width="600"
      height="450"
      style="border:0;"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    ></iframe>
  </div>
</div>
