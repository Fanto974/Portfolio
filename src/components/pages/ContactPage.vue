<script setup>
/**
 * ContactPage.vue — Chapter V (Colophon).
 *
 * The simplest of the pages — a centered call-to-action and a few links.
 */

import Page from '../Page.vue'
import { contact } from '../../data/contact.js'
</script>

<template>
  <Page
    chapter="v."
    title="-- Contact --"
    heading=""
    pageNumber="Page v · End"
    @close="$emit('close')"
  >
    <div class="contact-content">
      <div class="contact-mark fade-in">-- contact --</div>

      <h2 class="big-question fade-in delay-1">
        Have something to <span class="ital">build</span>?
        <em>Let's talk.</em>
      </h2>

      <a
        :href="`mailto:${contact.email}`"
        class="contact-email fade-in delay-2"
      >
        {{ contact.email }}
      </a>

      <div class="contact-links fade-in delay-3">
        <a
          v-for="link in contact.links"
          :key="link.label"
          :href="link.href"
          target="_blank"
          rel="noopener"
        >
          {{ link.label }}
        </a>
        <a :href="`tel:${contact.phone.replace(/\s/g, '')}`">
          {{ contact.phone }}
        </a>
      </div>
    </div>
  </Page>
</template>

<style scoped>
/*
  We pass an empty `heading` to <Page> because this page uses its own
  big centered title instead of the standard heading layout.
  The Page wrapper still gives us the chapter header, margin line, and footer.
*/

.contact-content {
  text-align: center;
  padding: 60px 0;
}

.contact-mark {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--copper);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  margin-bottom: 28px;
}

.big-question {
  font-family: var(--serif);
  font-size: clamp(44px, 7vw, 96px);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: 50px;
}
.big-question em {
  color: var(--copper);
  font-weight: 300;
  font-style: italic;
}
.big-question .ital {
  font-style: italic;
  font-weight: 400;
}

.contact-email {
  display: inline-block;
  font-family: var(--serif);
  font-style: italic;
  font-size: 26px;
  color: var(--ink);
  text-decoration: none;
  padding: 16px 40px;
  border-top: 1px solid var(--copper);
  border-bottom: 1px solid var(--copper);
  transition: all 0.3s;
  position: relative;
}
.contact-email::before,
.contact-email::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  border: 1px solid var(--copper);
  background: var(--paper);
}
.contact-email::before {
  top: -4px;
  left: -4px;
  border-right: none;
  border-bottom: none;
}
.contact-email::after {
  bottom: -4px;
  right: -4px;
  border-left: none;
  border-top: none;
}
.contact-email:hover {
  color: var(--copper);
  background: rgba(201, 123, 74, 0.08);
}

.contact-links {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 50px;
  flex-wrap: wrap;
}
.contact-links a {
  color: var(--ink-soft);
  text-decoration: none;
  font-family: var(--serif);
  font-style: italic;
  font-size: 18px;
  transition: color 0.2s;
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
}
.contact-links a:hover {
  color: var(--copper);
  border-bottom-color: var(--copper);
}

@media (max-width: 960px) {
  .contact-content { padding: 30px 0; }
  .contact-email { font-size: 18px; padding: 12px 24px; }
  .contact-links { gap: 24px; }
}
</style>
