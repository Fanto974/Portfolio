<script setup>
/**
 * JourneyPage.vue — Chapter II (Field Notes).
 *
 * A single v-for over the journey array. Each note has a date,
 * a title with place underneath, a description, and a tag.
 *
 * The diamond marker in the left margin is purely CSS (::before).
 */

import Page from '../Page.vue'
import { journeyLede, journey } from '../../data/journey.js'
</script>

<template>
  <Page
    chapter="ii."
    title="-- Through the journey --"
    heading="Field"
    emphasized="notes."
    :lede="journeyLede"
    pageNumber="Page ii"
    @close="$emit('close')"
  >
    <div class="field-notes fade-in delay-2">
      <div
        v-for="(note, i) in journey"
        :key="i"
        class="note"
      >
        <div class="note-grid">
          <div class="note-date">{{ note.date }}</div>
          <div class="note-body">
            <h3>{{ note.title }}</h3>
            <div class="place">{{ note.place }}</div>
            <p>{{ note.description }}</p>
          </div>
          <div class="note-tag">{{ note.tag }}</div>
        </div>
      </div>
    </div>
  </Page>
</template>

<style scoped>
.field-notes {
  position: relative;
  padding-left: 32px;
}

/* Vertical line running through the diamonds */
.field-notes::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 10px;
  bottom: 10px;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent,
    var(--line) 8%,
    var(--line) 92%,
    transparent
  );
}

.note {
  position: relative;
  padding: 24px 0;
  border-bottom: 1px solid var(--line-soft);
}
.note:last-child { border-bottom: none; }

/* Diamond marker on the timeline */
.note::before {
  content: '';
  position: absolute;
  left: -32px;
  top: 32px;
  width: 12px;
  height: 12px;
  border: 1px solid var(--copper);
  background: var(--paper);
  transform: rotate(45deg);
  transition: background 0.3s, transform 0.3s;
}
.note:hover::before {
  background: var(--copper);
  transform: rotate(45deg) scale(1.15);
}

.note-grid {
  display: grid;
  grid-template-columns: 130px 1fr 140px;
  gap: 28px;
  align-items: baseline;
}

.note-date {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--copper);
  letter-spacing: 0.05em;
}

.note-body h3 {
  font-family: var(--serif);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 4px;
}

.note-body .place {
  font-family: var(--serif);
  font-style: italic;
  color: var(--ink-faint);
  font-size: 14px;
  margin-bottom: 10px;
}

.note-body p {
  color: var(--ink-soft);
  font-size: 13px;
  max-width: 520px;
}

.note-tag {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-faint);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-align: right;
}

@media (max-width: 960px) {
  .field-notes { padding-left: 24px; }
  .note-grid {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .note-tag { text-align: left; }
}
</style>
