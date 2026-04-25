<script setup>
/**
 * App.vue — root component.
 *
 * Owns ONE piece of state: which page is currently open (or null = cover shown).
 * Renders the cover, the side tabs, and the active page.
 * Listens for Escape key to close.
 */

import { ref, onMounted, onUnmounted } from 'vue'
import { tabs } from './data/tabs.js'

import Cover from './components/Cover.vue'
import Tabs from './components/Tabs.vue'

import AboutPage from './components/pages/AboutPage.vue'
import JourneyPage from './components/pages/JourneyPage.vue'
import ProjectsPage from './components/pages/ProjectsPage.vue'
import InstrumentsPage from './components/pages/InstrumentsPage.vue'
import ContactPage from './components/pages/ContactPage.vue'

// --- State ---------------------------------------------------------------
// `activePage` is null when the cover is shown, or the id of an open page.
const activePage = ref(null)

// Map page id -> component. Used by <component :is="...">.
const pageComponents = {
  about: AboutPage,
  journey: JourneyPage,
  projects: ProjectsPage,
  instruments: InstrumentsPage,
  contact: ContactPage
}

// --- Actions -------------------------------------------------------------
function openPage(id) {
  activePage.value = id
}

function closePage() {
  activePage.value = null
}

// --- Keyboard ------------------------------------------------------------
function onKeydown(e) {
  if (e.key === 'Escape') closePage()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="stage">
    <div class="notebook">

      <!-- Side tabs (always visible, sticking out on the right) -->
      <Tabs
        :tabs="tabs"
        :active="activePage"
        @select="openPage"
      />

      <!-- Cover, fades out when a page opens -->
      <Cover :hidden="activePage !== null" />

      <!-- Active page. <component :is="..."> swaps the right component in -->
      <Transition name="page">
        <component
          v-if="activePage && pageComponents[activePage]"
          :is="pageComponents[activePage]"
          :key="activePage"
          @close="closePage"
        />
      </Transition>

    </div>
  </div>
</template>

<style scoped>
/* The "desk" the notebook sits on */
.stage {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

/* The notebook frame */
.notebook {
  position: relative;
  width: 100%;

  max-width: 1100px;
  min-height: 80vh;
}

/* Spine binding (left side) */
.notebook::before {
  content: '';
  position: absolute;
  left: -2px;
  top: 0;
  bottom: 0;
  width: 14px;
  background: linear-gradient(90deg, #050709 0%, #1a2330 50%, #0a1019 100%);
  border-radius: 2px 0 0 2px;
  z-index: 5;
  box-shadow: inset -2px 0 4px rgba(0, 0, 0, 0.6);
}

/* Stitched binding holes */
.notebook::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 8%;
  bottom: 8%;
  width: 4px;
  background-image: radial-gradient(circle, var(--copper) 1.5px, transparent 1.5px);
  background-size: 4px 24px;
  background-repeat: repeat-y;
  opacity: 0.6;
  z-index: 6;
}

/* Page transition */
.page-enter-active {
  transition: opacity 0.5s ease, transform 0.7s cubic-bezier(0.65, 0, 0.35, 1);
}
.page-leave-active {
  transition: opacity 0.3s ease;
}
.page-enter-from {
  opacity: 0;
  transform: rotateY(-8deg) translateX(-20px);
}
.page-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .stage { padding: 20px 12px; }
  .notebook { min-height: 90vh; }
  .notebook::before { width: 8px; }
}
</style>
