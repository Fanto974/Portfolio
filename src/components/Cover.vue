<script setup>
/**
 * Cover.vue — the closed-notebook cover.
 *
 * Props:
 *   - hidden: Boolean — true when a page is open (cover should fade out)
 */

defineProps({
  hidden: { type: Boolean, default: false }
})
</script>

<template>
  <div class="cover" :class="{ hidden }">
    <span class="cover-corner tl"></span>
    <span class="cover-corner tr"></span>
    <span class="cover-corner bl"></span>
    <span class="cover-corner br"></span>

    <div class="cover-top">
      <div class="cover-tag">-- Resume --</div>
      <div class="cover-vol">A working journal</div>
    </div>

    <div class="cover-center">
      <h1 class="cover-name">
        Mathis
        <span class="second">Buclon</span>
      </h1>
      <div class="cover-rule"></div>
      <p class="cover-subtitle">
        Studies, sketches &amp; selected works of a software engineering student.
      </p>

      <div class="cover-seal">
        <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="0.8">
          <g class="seal-rotate">
            <circle cx="70" cy="70" r="60" stroke="#c97b4a" />
            <circle cx="70" cy="70" r="48" stroke="#c97b4a" stroke-dasharray="2,3" />
            <text font-family="JetBrains Mono" font-size="6" fill="#c97b4a" letter-spacing="3">
              <textPath href="#circ" startOffset="0">EFREI · PARIS · MMXXVI · SOFTWARE ENGINEER · </textPath>
            </text>
            <defs>
              <path id="circ" d="M 70,70 m -54,0 a 54,54 0 1,1 108,0 a 54,54 0 1,1 -108,0" />
            </defs>
          </g>
          <circle cx="70" cy="70" r="32" stroke="#c97b4a" />
          <polygon points="70,46 90,58 90,82 70,94 50,82 50,58" stroke="#c97b4a" stroke-width="1" />
          <polygon points="70,58 80,76 60,76" stroke="#8c3a3a" stroke-width="1" />
          <circle cx="70" cy="70" r="3" fill="#c97b4a" />
        </svg>
      </div>
    </div>

    <div class="cover-bottom">
      <div class="left">
        Paris, France<br>
        <em>Open, Internship 2026</em>
      </div>
      <div class="right">

      </div>
    </div>

    <div class="open-hint">
      Choose a tab to open the notebook <span class="arrow">→</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  background: linear-gradient(135deg, var(--cover) 0%, var(--cover-edge) 100%);
  border: 1px solid var(--line);
  border-radius: 0 8px 8px 0;
  padding: 80px 70px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.6),
    inset 0 0 100px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  transition: opacity 0.4s ease;
}

.cover.hidden {
  opacity: 0;
  pointer-events: none;
}

/* Decorative double border */
.cover::before {
  content: '';
  position: absolute;
  inset: 30px;
  border: 1px solid rgba(201, 123, 74, 0.3);
  pointer-events: none;
}
.cover::after {
  content: '';
  position: absolute;
  inset: 38px;
  border: 1px solid rgba(201, 123, 74, 0.15);
  pointer-events: none;
}

.cover-corner {
  position: absolute;
  width: 28px;
  height: 28px;
  border-color: var(--copper);
  z-index: 2;
}
.cover-corner.tl { top: 50px; left: 50px;  border-top: 1px solid; border-left: 1px solid; }
.cover-corner.tr { top: 50px; right: 50px; border-top: 1px solid; border-right: 1px solid; }
.cover-corner.bl { bottom: 50px; left: 50px;  border-bottom: 1px solid; border-left: 1px solid; }
.cover-corner.br { bottom: 50px; right: 50px; border-bottom: 1px solid; border-right: 1px solid; }

.cover-top { text-align: center; z-index: 2; position: relative; }
.cover-tag {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--copper);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  margin-bottom: 24px;
}
.cover-vol {
  font-family: var(--serif);
  font-style: italic;
  font-size: 16px;
  color: var(--ink-faint);
  letter-spacing: 0.1em;
}

.cover-center { text-align: center; z-index: 2; position: relative; }
.cover-name {
  font-family: var(--serif);
  font-size: clamp(50px, 8vw, 110px);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 0.95;
  margin-bottom: 12px;
}
.cover-name .second {
  display: block;
  font-style: italic;
  font-weight: 300;
  color: var(--copper);
}

.cover-rule {
  width: 80px;
  height: 1px;
  background: var(--copper);
  margin: 30px auto;
  position: relative;
}
.cover-rule::before,
.cover-rule::after {
  content: '◆';
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: var(--copper);
  font-size: 8px;
}
.cover-rule::before { left: -16px; }
.cover-rule::after  { right: -16px; }

.cover-subtitle {
  font-family: var(--serif);
  font-style: italic;
  font-size: 22px;
  color: var(--ink-soft);
  font-weight: 300;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.5;
}

.cover-seal {
  margin: 50px auto 30px;
  width: 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cover-seal svg .seal-rotate {
  animation: spin 80s linear infinite;
  transform-origin: 70px 70px;
}
@keyframes spin { to { transform: rotate(360deg); } }

.cover-bottom {
  z-index: 2;
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  font-family: var(--mono);
  font-size: 10px;
  color: var(--ink-faint);
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.cover-bottom .right { text-align: right; }
.cover-bottom em {
  color: var(--copper);
  font-style: normal;
}

.open-hint {
  text-align: center;
  margin-top: 30px;
  font-family: var(--serif);
  font-style: italic;
  font-size: 14px;
  color: var(--ink-faint);
  letter-spacing: 0.05em;
  z-index: 2;
  position: relative;
}
.open-hint .arrow {
  display: inline-block;
  margin-left: 8px;
  color: var(--copper);
  animation: nudge 2s ease-in-out infinite;
}
@keyframes nudge {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(6px); }
}

@media (max-width: 960px) {
  .cover { padding: 50px 28px; }
  .cover::before { inset: 18px; }
  .cover::after  { inset: 24px; }
  .cover-corner { width: 18px; height: 18px; }
  .cover-corner.tl { top: 30px; left: 30px; }
  .cover-corner.tr { top: 30px; right: 30px; }
  .cover-corner.bl { bottom: 30px; left: 30px; }
  .cover-corner.br { bottom: 30px; right: 30px; }
  .cover-tag { font-size: 9px; letter-spacing: 0.25em; }
  .cover-seal { width: 100px; height: 100px; }
  .cover-subtitle { font-size: 16px; }
  .cover-bottom {
    font-size: 8px;
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  .cover-bottom .right { text-align: center; }
}
</style>
