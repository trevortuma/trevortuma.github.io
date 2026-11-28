---
layout: page
permalink: /measures/
title: Measures
nav: true
nav_order: 4
description: >
  Survey measures of students' mentoring experiences developed by Dr. Tuma and
  colleagues for use in research, evaluation, and educational practice.
---

{% assign murs = site.data.measures.murs %}

<nav class="measure-toc" aria-label="On this page">
  <a href="#murs">MURS (undergraduate researchers)</a> ·
  <a href="#merge">MERGE (doctoral students)</a> ·
  <a href="#guidance">Guidance for practitioners</a>
</nav>

<section class="research-area" id="murs" markdown="1">

## Mentoring in Undergraduate Research Survey (MURS)

**Who it is for:** undergraduates who are doing, or have recently done, research with a mentor.

**Availability:** freely available for research, evaluation, and educational use. No permission is needed; please cite the original article.

**What it measures:** {{ murs.n_items }} items across seven dimensions of mentoring experiences, from supportive (accessibility, technical support, psychosocial support) to harmful (abusive supervision, interpersonal mismatch, sexual harassment, unfair treatment).

<p class="measure-downloads">
  <a href="{{ '/assets/measures/MURS_form.pdf' | relative_url }}">Survey form (PDF)</a> ·
  <a href="{{ '/assets/measures/MURS_items.csv' | relative_url }}">Item file for survey software (CSV)</a> ·
  <a href="https://doi.org/10.1187/cbe.23-07-0141">Validation article</a> ·
  <a href="{{ '/assets/pdf/papers/Limeri_2024_CBE-LSE_supplement.pdf' | relative_url }}">Supplemental materials</a>
</p>

### Administering the MURS

- **Instructions to respondents:** Ask students to think about one person who mentored them in research. This could be the person they worked with most closely or the person who influenced them most. The mentor can be a faculty member, postdoctoral researcher, graduate student, or someone else in the research group.
- **Prompt:** "Please indicate the extent to which you agree or disagree with each of these statements."
- **Response scale:** {{ murs.scale }}.
- **Sexual harassment items** ask how often each behavior occurred (Never, Less than monthly, Weekly, Daily). Precede them with a content warning and information about confidential support resources at your institution, and let students skip them.

### Scoring the MURS

1. **Reverse-score** the accessibility, technical support, and psychosocial support items (6 − response), so that higher scores always indicate more negative mentoring experiences.
2. **Score sexual harassment items** as 0 (Never) or 1 (any other response). Endorsement of these items is rare, so report the percentage of students who reported any occurrence.
3. **Compute dimension scores** as the mean of the items in each dimension. An overall score can also be computed as the mean across dimensions.
4. **Use dimension scores or the overall score** rather than separate "supportive" and "destructive" totals. Interpersonal mismatch relates to both, so those two summary scores are not recommended.

<details class="measure-items">
  <summary>View all {{ murs.n_items }} MURS items</summary>
  {% for dim in murs.dimensions %}
    <h4>{{ dim.name }}{% if dim.reverse %} <span class="measure-note">(reverse-scored)</span>{% endif %}{% if dim.frequency %} <span class="measure-note">(frequency scale)</span>{% endif %}</h4>
    <ol>{% for item in dim.items %}<li>{{ item }}</li>{% endfor %}</ol>
  {% endfor %}
</details>

<p class="measure-cite"><strong>Cite as:</strong> Limeri, L. B., Carter, N. T., Hess, R. A., Tuma, T. T., Koscik, I., Morrison, A. J., Outlaw, B., Royston, K. S., Bridges, B. H. T., &amp; Dolan, E. L. (2024). Development of the Mentoring in Undergraduate Research Survey. <em>CBE—Life Sciences Education, 23</em>(2), ar26. <a href="https://doi.org/10.1187/cbe.23-07-0141">https://doi.org/10.1187/cbe.23-07-0141</a></p>

</section>

<section class="research-area" id="merge" markdown="1">

## Mentoring Experiences in Research & Graduate Education (MERGE) Scale

**Who it is for:** doctoral students in research-based graduate programs.

**Availability:** the MERGE is available on request. If you are interested in using it, please email Dr. Tuma at <a href="mailto:ttuma@hawaii.edu?subject=MERGE%20scale%20request">ttuma@hawaii.edu</a> for the items, survey form, and scoring key.

**What it measures:** 37 items across six factors: responsiveness, career support, relationship strain, psychosocial support, relationship quality, and negative mentoring behaviors. Unlike measures that focus only on supportive mentoring, the MERGE captures both positive and negative mentoring experiences, which the validation research shows are distinct rather than opposite ends of a single continuum.

<p class="measure-downloads">
  <a href="mailto:ttuma@hawaii.edu?subject=MERGE%20scale%20request">Request the MERGE by email</a> ·
  <a href="https://doi.org/10.64898/2026.09.19.752913">Validation preprint</a>
</p>

### Administering the MERGE

- **Instructions to respondents:** Ask students to respond with their dissertation advisor in mind. Students who are co-advised or have more than one advisor should choose one advisor to report on.
- **Prompt:** "Please indicate the extent to which you agree or disagree with each of these statements."
- **Response scale:** 1 = Strongly disagree to 5 = Strongly agree.

### Scoring the MERGE

1. **Reverse-score** the negatively worded items in the responsiveness and career support factors (6 − response). These items are identified in the scoring key provided with the measure.
2. **Compute factor scores** as the mean of the items in each factor. Higher scores indicate more of the construct; for example, higher relationship strain and negative mentoring behaviors scores indicate more negative experiences.
3. **Report the six factor scores separately.** Each factor showed a distinct pattern of associations with students' outcomes in the validation research.

<p class="measure-cite"><strong>Cite as:</strong> Tuma, T. T., Robertson, M. E., &amp; Dolan, E. L. (2026). Advancing the conceptualization and measurement of mentorship: The Mentoring Experiences in Research &amp; Graduate Education (MERGE) Scale. <em>bioRxiv</em>. <a href="https://doi.org/10.64898/2026.09.19.752913">https://doi.org/10.64898/2026.09.19.752913</a></p>

</section>

<section class="research-area" id="guidance" markdown="1">

## Guidance for practitioners

These measures can help programs, departments, and institutions understand students' mentoring experiences, identify areas that need attention, and evaluate efforts to improve mentoring over time. To use them well:

- **Protect students' confidentiality.** Collect responses anonymously or confidentially, and report results only for groups large enough that individual students cannot be identified.
- **Focus on programs, not individual mentors.** Use results to make structural changes, such as setting shared expectations, offering mentor training, or adjusting workload and recognition for mentoring. Avoid judging individual mentors from a small number of student responses.
- **Do not use scores for high-stakes decisions.** Cut scores and score interpretations for rewarding or sanctioning mentors have not been established. Using scores this way could also expose students to retaliation or discourage faculty from mentoring.
- **Look at the full profile of scores.** Patterns across dimensions, for example strong psychosocial support but limited accessibility, are often more useful for planning than a single overall score.
- **Check the measures in your own data.** Report reliability for your sample, and interpret results in light of your students and context.

Questions about using the measures, or interested in support with evaluation? [Get in touch]({{ '/contact/' | relative_url }}).

</section>
