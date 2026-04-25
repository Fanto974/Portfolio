<script setup>
/**
 * Page.vue — generic page chrome (header, footer, margin line, layout).
 *
 * Each "real" page (AboutPage, JourneyPage, etc.) wraps its content in this
 * component and only writes the actual content. Avoids repeating the boilerplate.
 *
 * Props:
 *   - chapter: String — roman numeral, e.g. 'i.', 'ii.'
 *   - title: String — small label shown next to chapter, e.g. '— Introduction —'
 *   - heading: String — the big H2 heading for this page
 *   - emphasized: String — the part of the heading shown in copper italic
 *   - lede: String — short italic intro line below the heading
 *   - pageNumber: String — what to show in the footer, e.g. 'Page i'
 *
 * Emits:
 *   - close — when the user clicks the "← Cover" button or hits Escape
 *
 * Slots:
 *   - default — page body content
 */

defineProps({
  chapter:    { type: String, required: true },
  title:      { type: String, required: true },
  heading:    { type: String, required: true },
  emphasized: { type: String, default: '' },
  lede:       { type: String, default: '' },
  pageNumber: { type: String, required: true }
})

defineEmits(['close'])
</script>

<template>
  <article class="page active">
    <header class="page-header">
      <div class="page-chapter">
        Chapter <span class="roman">{{ chapter }}</span>
      </div>
      <div class="page-title">{{ title }}</div>
      <button class="close-btn" @click="$emit('close')">← Cover</button>
    </header>

    <h2 class="page-heading fade-in">
      {{ heading }} <em v-if="emphasized">{{ emphasized }}</em>
    </h2>
    <p v-if="lede" class="page-lede fade-in delay-1">{{ lede }}</p>

    <!-- Real page content goes here -->
    <slot />

    <footer class="page-footer">
      <span>Notebook</span>
      <span>{{ pageNumber }}</span>
    </footer>
  </article>
</template>

<style scoped>
.page {
  position: absolute;
  inset: 0;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 0 8px 8px 0;
  padding: 60px 70px 60px 90px;
  overflow-y: auto;
  overflow-x: hidden;
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.6),
    inset 0 0 100px rgba(0, 0, 0, 0.2);
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
  background-size: 28px 28px;
}

/* Red margin line (left side, like a real notebook) */
.page::before {
  content: '';
  position: absolute;
  left: 60px;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(140, 58, 58, 0.25);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 50px;
}
.page-chapter {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--copper);
  letter-spacing: 0.25em;
  text-transform: uppercase;
}
.page-chapter .roman {
  color: var(--ink);
  font-family: var(--serif);
  font-style: italic;
  font-size: 14px;
  margin-left: 8px;
}
.page-title {
  font-family: var(--serif);
  font-style: italic;
  font-size: 18px;
  color: var(--ink-faint);
  font-weight: 300;
}
.close-btn {
  background: none;
  border: 1px solid var(--line);
  color: var(--ink-faint);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  padding: 8px 14px;
  cursor: pointer;
  transition: all 0.2s;
  border-radius: 2px;
}
.close-btn:hover {
  color: var(--copper);
  border-color: var(--copper);
}

.page-heading {
  font-family: var(--serif);
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 400;
  line-height: 0.95;
  letter-spacing: -0.015em;
  margin-bottom: 16px;
}
.page-heading em {
  color: var(--copper);
  font-style: italic;
  font-weight: 300;
}

.page-lede {
  font-family: var(--serif);
  font-style: italic;
  font-size: 20px;
  color: var(--ink-soft);
  font-weight: 300;
  max-width: 620px;
  margin-bottom: 60px;
  line-height: 1.55;
}

.page-footer {
  margin-top: 80px;
  padding-top: 30px;
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-faint);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.page-footer em {
  color: var(--copper);
  font-style: normal;
}

@media (max-width: 960px) {
  .page { padding: 40px 28px 40px 50px; }
  .page::before { left: 32px; }
  .page-header {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
