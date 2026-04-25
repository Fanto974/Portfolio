<script setup>
/**
 * AboutPage.vue — example page (Chapter I).
 *
 * This is the *template* for how to build the other pages:
 *   1. Import data from /src/data/<page>.js
 *   2. Wrap content in <Page ...> giving it the chapter info
 *   3. Use v-html / v-for over the data instead of writing markup by hand
 *   4. Forward the @close event up to the parent
 *
 * Look at this file when you build JourneyPage / ProjectsPage / etc.
 */

import Page from '../Page.vue'
import { aboutLede, aboutParagraphs, specimen } from '../../data/about.js'
</script>

<template>
  <Page
    chapter="i."
    title="-- Introduction --"
    heading="A short"
    emphasized="introduction."
    :lede="aboutLede"
    pageNumber="Page i"
    @close="$emit('close')"
  >
    <div class="about-grid">
      <!--
        Paragraphs come from data/about.js. We use v-html because
        each paragraph contains <strong> and <span class="drop"> tags
        for the typographic accents (drop cap + copper highlights).
      -->
      <div class="about-prose fade-in delay-2">
        <p
          v-for="(para, i) in aboutParagraphs"
          :key="i"
          v-html="para"
        />
      </div>

      <!-- Right-hand specimen card with the dry facts -->
      <aside class="specimen-card fade-in delay-3">
        <div
          v-for="row in specimen"
          :key="row.key"
          class="specimen-row"
        >
          <span class="k">{{ row.key }}</span>
          <span class="v" :class="{ accent: row.accent }">{{ row.value }}</span>
        </div>
      </aside>
    </div>
  </Page>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 60px;
  align-items: start;
}

/* Body prose */
.about-prose {
  font-family: var(--serif);
  font-size: 22px;
  font-weight: 300;
  line-height: 1.55;
}
.about-prose :deep(p + p) { margin-top: 18px; }
.about-prose :deep(strong) {
  color: var(--copper);
  font-weight: 500;
  font-style: italic;
}
.about-prose :deep(.drop) {
  font-size: 60px;
  font-weight: 400;
  line-height: 1;
  float: left;
  color: var(--copper);
  margin: 4px 12px -4px 0;
  font-style: italic;
}

/* Right-hand fact sheet */
.specimen-card {
  border: 1px solid var(--line);
  background: var(--paper-2);
  padding: 28px;
  position: relative;
}
.specimen-card::before {
  content: 'if you do not want to read';
  position: absolute;
  top: -10px;
  left: 20px;
  background: var(--paper);
  padding: 0 12px;
  font-family: var(--mono);
  font-size: 10px;
  color: var(--copper);
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.specimen-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px dashed var(--line);
}
.specimen-row:last-child {
  border-bottom: none;
}
.specimen-row .k {
  color: var(--ink-faint);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.05em;
}
.specimen-row .v {
  font-family: var(--serif);
  font-style: italic;
  font-size: 15px;
}
.specimen-row .v.accent {
  color: var(--copper);
}

@media (max-width: 960px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .about-prose { font-size: 18px; }
}
</style>
