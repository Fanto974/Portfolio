<script setup>
/**
 * ProjectPlate.vue — a single project card ("plate").
 *
 * This is a sub-component of ProjectsPage. Splitting it out keeps the
 * parent's template clean and means that if you want to reuse a project
 * card elsewhere (e.g. on the home page later) you just import this.
 *
 * Props:
 *   - project: full project object from /data/projects.js
 *
 * Sizes are driven by the `size` prop on the root element via a class
 * (size-feat | size-tall | size-wide | size-small). The grid layout
 * is set by the parent, not here.
 */

defineProps({
  project: { type: Object, required: true }
})
</script>

<template>
  <component
    :is="project.github ? 'a' : 'article'"
    class="plate"
    :class="`size-${project.size}`"
    v-bind="project.github ? { href: project.github, target: '_blank', rel: 'noopener' } : {}"
  >
    <div class="plate-num">{{ project.plate }}</div>
    <div class="plate-corner"></div>

    <!--
      Two cases:
        - if a real image is provided, render it
        - otherwise show the placeholder with pictogram + label
    -->
    <div v-if="project.image" class="plate-visual">
      <img :src="project.image" :alt="project.title" />
    </div>
    <div
      v-else
      class="plate-visual placeholder"
      :data-pictogram="project.pictogram"
      :data-label="project.placeholderLabel"
    ></div>

    <div class="plate-overlay">
      <div class="plate-tags">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="plate-tag"
        >
          {{ tag }}
        </span>
      </div>
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      <div class="plate-meta">
        <span>{{ project.meta }}</span>
        <span class="arrow">{{ project.cta }}</span>
      </div>
    </div>
  </component>
</template>

<style scoped>
.plate {
  display: block;
  text-decoration: none;
  color: inherit;
  position: relative;
  border: 1px solid var(--line);
  background: var(--paper-2);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.4s ease, border-color 0.3s ease;
}
.plate:hover {
  transform: translateY(-4px);
  border-color: var(--copper);
}
.plate:hover .plate-visual { transform: scale(1.04); }
.plate:hover .plate-overlay { opacity: 1; }

/* Size variants — these define the GRID SPAN for the plate.
   The grid columns/rows are configured by the parent ProjectsPage. */
.size-feat  { grid-column: span 4; grid-row: span 2; }
.size-tall  { grid-column: span 2; grid-row: span 2; }
.size-wide  { grid-column: span 6; grid-row: span 1; }
.size-small { grid-column: span 2; grid-row: span 1; }

.plate-visual {
  position: absolute;
  inset: 0;
  background: var(--paper-3);
  transition: transform 0.6s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.plate-visual.placeholder {
  background:
    linear-gradient(135deg, rgba(201, 123, 74, 0.08) 0%, transparent 50%),
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    var(--paper-3);
  background-size: 100% 100%, 24px 24px, 24px 24px, 100% 100%;
}
.plate-visual.placeholder::after {
  content: attr(data-pictogram);
  font-family: var(--serif);
  font-style: italic;
  font-size: 50px;
  color: var(--copper);
  opacity: 0.45;
}
.plate-visual.placeholder::before {
  content: attr(data-label);
  position: absolute;
  bottom: 14px;
  left: 18px;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-faint);
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.plate-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.plate-corner {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 18px;
  height: 18px;
  border-top: 1px solid var(--copper);
  border-right: 1px solid var(--copper);
  z-index: 4;
  opacity: 0.7;
}

.plate-num {
  position: absolute;
  top: 14px;
  left: 16px;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--copper);
  letter-spacing: 0.2em;
  z-index: 4;
}

.plate-overlay {
  position: absolute;
  inset: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(
    180deg,
    rgba(15, 22, 32, 0.0) 0%,
    rgba(15, 22, 32, 0.4) 45%,
    rgba(15, 22, 32, 0.95) 80%,
    rgba(15, 22, 32, 1) 100%
  );
  opacity: 0.85;
  transition: opacity 0.3s;
  z-index: 3;
}

.plate-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.plate-tag {
  font-family: var(--mono);
  font-size: 9px;
  color: var(--copper);
  letter-spacing: 0.12em;
  padding: 2px 8px;
  border: 1px solid rgba(201, 123, 74, 0.5);
  background: rgba(15, 22, 32, 0.7);
}

.plate-overlay h3 {
  font-family: var(--serif);
  font-size: 22px;
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 8px;
}
.size-feat .plate-overlay h3 {
  font-size: 32px;
  font-style: italic;
}
.size-small .plate-overlay h3 {
  font-size: 18px;
}

.plate-overlay p {
  font-size: 12px;
  color: var(--ink-soft);
  line-height: 1.55;
  max-width: 460px;
}
.size-small .plate-overlay p {
  display: none;
}

.plate-meta {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  font-family: var(--mono);
  font-size: 9px;
  color: var(--ink-faint);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.plate-meta .arrow {
  color: var(--copper);
}

@media (max-width: 960px) {
  /* On mobile everything collapses to a single column */
  .size-feat,
  .size-tall,
  .size-wide,
  .size-small {
    grid-column: span 1;
    grid-row: span 1;
  }
  .size-feat .plate-overlay h3 {
    font-size: 22px;
  }
}
</style>
