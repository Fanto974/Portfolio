<script setup>
/**
 * InstrumentsPage.vue — Chapter IV.
 *
 * Two patterns at once:
 *   1. Nested v-for: groups → items inside each group.
 *   2. A flat v-for over the `interests` array for the Marginalia strip.
 *
 * Notice that the data is already grouped logically in
 * /src/data/instruments.js — that's the whole point of separating data
 * from markup. Adding a new skill is just pushing into the right array.
 */

import Page from '../Page.vue'
import {
  instrumentsLede,
  instrumentGroups,
  interests
} from '../../data/instruments.js'
</script>

<template>
  <Page
    chapter="iv."
    title="-- Instruments --"
    heading="Instruments &"
    emphasized="methods."
    :lede="instrumentsLede"
    pageNumber="Page iv"
    @close="$emit('close')"
  >
    <!-- Nested v-for: outer over groups, inner over each group's items -->
    <div class="instruments fade-in delay-2">
      <div
        v-for="group in instrumentGroups"
        :key="group.heading"
        class="instrument-group"
      >
        <h3>{{ group.heading }}</h3>
        <div class="sub">{{ group.sub }}</div>
        <ul class="instrument-list">
          <li v-for="item in group.items" :key="item.name">
            <span class="name">{{ item.name }}</span>
            <span class="desc">{{ item.desc }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Marginalia strip -->
    <div class="interests-strip fade-in delay-3">
      <div class="left">
        <div class="lab">§ Marginalia</div>
        <h3>Off the desk.</h3>
      </div>
      <div class="right">
        <div
          v-for="interest in interests"
          :key="interest"
          class="interest-item"
        >
          {{ interest }}
        </div>
      </div>
    </div>
  </Page>
</template>

<style scoped>
.instruments {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px 70px;
}

.instrument-group h3 {
  font-family: var(--serif);
  font-style: italic;
  font-size: 28px;
  font-weight: 400;
  color: var(--copper);
  margin-bottom: 6px;
}

.instrument-group .sub {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-faint);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.instrument-list {
  list-style: none;
}
.instrument-list li {
  padding: 12px 0;
  border-bottom: 1px solid var(--line-soft);
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 18px;
  align-items: baseline;
}
.instrument-list li:last-child {
  border-bottom: none;
}
.instrument-list .name {
  font-family: var(--serif);
  font-size: 16px;
  font-style: italic;
}
.instrument-list .desc {
  font-size: 12px;
  color: var(--ink-soft);
}

/* Marginalia strip */
.interests-strip {
  margin-top: 50px;
  padding-top: 36px;
  border-top: 1px solid var(--line);
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 30px;
  align-items: center;
}
.interests-strip .lab {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--copper);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.interests-strip h3 {
  font-family: var(--serif);
  font-size: 24px;
  font-style: italic;
  font-weight: 300;
}
.interests-strip .right {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
}

.interest-item {
  font-family: var(--serif);
  font-size: 18px;
  font-style: italic;
  font-weight: 300;
  color: var(--ink-soft);
  position: relative;
  padding-left: 20px;
}
.interest-item::before {
  content: '\25C6';
  position: absolute;
  left: 0;
  color: var(--copper);
  font-size: 9px;
  top: 8px;
}

@media (max-width: 960px) {
  .instruments {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .interests-strip {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
