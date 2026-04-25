<script setup>
/**
 * Tabs.vue — the colored tabs sticking out on the right side of the notebook.
 *
 * Props:
 *   - tabs: Array<{ id, label, roman, color }>
 *   - active: String | null  -> id of the currently active tab (or null)
 *
 * Emits:
 *   - select(id) when a tab is clicked
 */

defineProps({
  tabs: { type: Array, required: true },
  active: { type: String, default: null }
})

defineEmits(['select'])
</script>

<template>
  <div class="tabs">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="tab"
      :class="{ active: active === tab.id }"
      :data-color="tab.color"
      :data-num="tab.roman"
      @click="$emit('select', tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  position: absolute;
  right: -52px;
  top: 60px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 4;
}

.tab {
  background: var(--cover-edge);
  border: 1px solid var(--line);
  border-left: none;
  color: var(--ink-soft);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  padding: 16px 14px 16px 18px;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  transition: all 0.4s cubic-bezier(0.65, 0, 0.35, 1);
  border-radius: 0 4px 4px 0;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.4);
}

.tab::before {
  content: attr(data-num);
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  writing-mode: horizontal-tb;
  font-size: 8px;
  color: var(--copper);
  letter-spacing: 0.1em;
}

/* Color stripe per tab — driven by data-color attribute */
.tab[data-color='copper']   { border-left: 4px solid var(--copper); }
.tab[data-color='burgundy'] { border-left: 4px solid var(--burgundy); }
.tab[data-color='moss']     { border-left: 4px solid var(--moss); }
.tab[data-color='gold']     { border-left: 4px solid var(--gold); }
.tab[data-color='ink']      { border-left: 4px solid var(--ink-faint); }

.tab:hover {
  transform: translateX(8px);
  color: var(--ink);
  background: var(--paper-3);
}

.tab.active {
  transform: translateX(12px);
  color: var(--copper);
  background: var(--paper-2);
}

@media (max-width: 960px) {
  .tabs {
    right: -38px;
    top: 30px;
    gap: 6px;
  }
  .tab {
    height: 90px;
    font-size: 8px;
    padding: 12px 8px 12px 12px;
    letter-spacing: 0.12em;
  }
  .tab[data-color] { border-left-width: 3px; }
}
</style>
