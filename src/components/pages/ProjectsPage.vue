<script setup>
/**
 * ProjectsPage.vue — Chapter III (Plates).
 *
 * Notice how thin this file is: most of the work has been delegated
 * to <ProjectPlate>. This page only owns:
 *   - the grid layout (defined here so it can be tweaked without touching
 *     the individual cards)
 *   - the v-for that maps each project from the data file to a card.
 *
 * That's the Vue way: small components, each doing one thing well,
 * composed together.
 */

import Page from '../Page.vue'
import ProjectPlate from '../ProjectPlate.vue'
import { projectsLede, projects } from '../../data/projects.js'
</script>

<template>
  <Page
    chapter="iii."
    title="-- Projects --"
    heading="Selected"
    emphasized="projects."
    :lede="projectsLede"
    pageNumber="Page iii"
    @close="$emit('close')"
  >
    <div class="projects-mosaic fade-in delay-2">
      <ProjectPlate
        v-for="(project, i) in projects"
        :key="i"
        :project="project"
      />
    </div>
  </Page>
</template>

<style scoped>
/*
  The grid that lays out the plates. ProjectPlate handles its own
  span via the size-* classes, but the columns/rows of the grid are
  defined here.
*/
.projects-mosaic {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: 180px;
  gap: 18px;
}

@media (max-width: 960px) {
  .projects-mosaic {
    grid-template-columns: 1fr;
    grid-auto-rows: 220px;
    gap: 14px;
  }
}
</style>
