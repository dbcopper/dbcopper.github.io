<h2 id="publications" style="margin: 2px 0px -15px;">First Author Publications</h2>

<div class="publications">
{% assign visible_first_author = site.data.publications.first_author | where_exp: 'entry', 'entry.hidden != true' %}

{% if visible_first_author.size > 0 %}
{% assign publication_statuses = 'published,in_progress' | split: ',' %}
<div class="publication-tabs" role="tablist" aria-label="Publication status" hidden>
{% for status in publication_statuses %}
{% assign entries = visible_first_author | where: 'status', status %}
<button type="button" class="publication-tab" id="tab-{{ status }}" role="tab" aria-controls="panel-{{ status }}" aria-selected="{% if forloop.first %}true{% else %}false{% endif %}" tabindex="{% if forloop.first %}0{% else %}-1{% endif %}">{% if status == 'published' %}Published{% else %}Under Review{% endif %} <span class="publication-count">{{ entries.size }}</span></button>
{% endfor %}
</div>
{% for status in publication_statuses %}
{% assign entries = visible_first_author | where: 'status', status %}
<div class="publication-panel" id="panel-{{ status }}" role="tabpanel" aria-labelledby="tab-{{ status }}" tabindex="0">
<h3 class="publication-panel-heading">{% if status == 'published' %}Published{% else %}Under Review{% endif %}</h3>
{% if status == 'published' %}
<div class="publication-directions" role="group" aria-label="Research direction" hidden>
  <button type="button" class="publication-direction" data-direction="all" data-label="All published papers" aria-pressed="true" aria-controls="bibliography-published">All <span class="publication-count">{{ entries.size }}</span></button>
  {% for direction in site.data.publications.research_directions %}
  {% assign direction_entries = entries | where: 'research_direction', direction.id %}
  <button type="button" class="publication-direction" data-direction="{{ direction.id }}" data-label="{{ direction.label | escape }}" aria-label="{{ direction.label | escape }} ({{ direction_entries.size }})" aria-pressed="false" aria-controls="bibliography-published">{{ direction.short_label | escape }} <span class="publication-count">{{ direction_entries.size }}</span></button>
  {% endfor %}
</div>
<h3 class="publication-direction-heading" hidden></h3>
<p class="publication-filter-status" role="status"></p>
<p class="publication-empty" hidden>No published papers in this research direction yet.</p>
{% endif %}
<ol class="bibliography" id="bibliography-{{ status }}">
{% for link in entries %}
{% assign badge_label = link.impact_factor %}
{% if link.conference_rank == 'CCF A' %}
  {% assign badge_label = link.conference_rank %}
{% endif %}
<li{% if status == 'published' %} data-research-direction="{{ link.research_direction | escape }}"{% endif %}>
<div class="pub-row">
  {% if link.image %}
  <div class="col-sm-3 abbr" style="position: relative;padding-right: 15px;padding-left: 15px;">
    <div class="pub-image-wrap">
      <img src="{{ link.image }}" alt="{{ link.title | escape }}" class="teaser img-fluid z-depth-1"{% if link.image_fit == 'contain' %} style="object-fit: contain; background-color: #fff;"{% endif %}>
      {% if link.conference_short %}
      <abbr class="badge pub-venue-badge">{{ link.conference_short }}</abbr>
      {% endif %}
      {% if badge_label %}
      <span class="badge impact-factor-badge">{{ badge_label | escape }}</span>
      {% endif %}
    </div>
  </div>
  {% endif %}
  <div class="col-sm-9" style="position: relative;padding-right: 15px;padding-left: 20px;">
      {% assign title_url = link.page %}
      <div class="title">{% if title_url %}<a href="{{ title_url }}">{{ link.title }}</a>{% else %}{{ link.title }}{% endif %}</div>
      <div class="author">{{ link.authors }}</div>
      <div class="periodical"><em>{{ link.conference }}</em>
      {% if status == 'published' %}
        {% if badge_label == 'CCF A' %}
        <strong class="publication-metric">{{ badge_label }}</strong>
        {% elsif badge_label contains 'IF ' %}
        <strong class="publication-metric" title="2025 Journal Impact Factor">{{ badge_label | escape }}</strong>
        {% endif %}
      {% endif %}
      </div>
    {% if link.pdf or link.code or link.bibtex or link.notes or link.others %}
    <div class="links">
      {% if link.pdf %}
      <a href="{{ link.pdf }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Paper</a>
      {% endif %}
      {% if link.code %}
      <a href="{{ link.code }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">Code</a>
      {% endif %}
      {% if link.bibtex %}
      <a href="{{ link.bibtex }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">BibTex</a>
      {% endif %}
      {% if link.notes %}
      <strong><i style="color:#e74d3c">{{ link.notes }}</i></strong>
      {% endif %}
      {% if link.others %}
      {{ link.others }}
      {% endif %}
    </div>
    {% endif %}
  </div>
</div>
</li>
<br>
{% endfor %}
</ol>
</div>
{% endfor %}
{% endif %}
</div>
