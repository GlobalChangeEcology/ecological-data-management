<template>
  <div class="desktop-window">
    <div class="desktop-window__header">
      <span class="desktop-window__title">John_Doe_Project_Steve</span>
      <span class="desktop-window__breadcrumb">Desktop ▸ chaos-drive</span>
    </div>

    <div class="desktop-window__body">
      <div class="desktop-column">
        <div class="desktop-column__heading">
          <span class="desktop-column__icon">📁</span>
          <span class="desktop-column__label">data</span>
        </div>
        <ul class="desktop-column__list">
          <li>.../</li>
          <li>birds_use_this_one.xlsx</li>
          <li>data_backup.xlsx</li>
          <li>data_final.xlsx</li>
          <li>data_final_v3_REAL.xlsx</li>
          <li>data_test_small.xlsx</li>
        </ul>
        <div class="desktop-column__footer">6 items — modified 2 hrs ago</div>
      </div>

      <div class="desktop-column">
        <div class="desktop-column__heading">
          <span class="desktop-column__icon">📁</span>
          <span class="desktop-column__label">scripts</span>
        </div>
        <ul class="desktop-column__list">
          <li>clean_data.R</li>
          <li>clean_data_new.R</li>
          <li>run_me.R</li>
          <li class="desktop-column__item--warn">script_old.R</li>
          <li class="desktop-column__item--danger">untitled1.R</li>
        </ul>
        <div class="desktop-column__footer">git status: dirty</div>
      </div>

      <div class="desktop-column desktop-column--grid">
        <div class="desktop-grid">
          <div class="desktop-grid__item">
            <span class="desktop-grid__icon">📝</span>
            <span class="desktop-grid__label">notes.docx</span>
          </div>
          <div class="desktop-grid__item">
            <span class="desktop-grid__icon">🖼️</span>
            <span class="desktop-grid__label">plot_fin.png</span>
          </div>
          <div class="desktop-grid__item">
            <span class="desktop-grid__icon">🖼️</span>
            <span class="desktop-grid__label">plot1.jpeg</span>
          </div>
          <div class="desktop-grid__item">
            <span class="desktop-grid__icon">📄</span>
            <span class="desktop-grid__label">TODO.txt</span>
          </div>
        </div>
        <div class="desktop-sticky">RE: data_final_v3_REAL??</div>
      </div>
    </div>

    <div class="desktop-window__status">Last synced: never</div>
  </div>
</template>

<script setup lang="ts">
// Presentational component only; no props needed for this static mockup.
</script>

<style scoped>
.desktop-window {
  position: relative;
  margin-top: 2rem;
  height: 460px;
  border-radius: 28px;
  padding: 1.5rem 1.5rem 2.25rem 1.5rem;
  color: #e2e8f0;
  background:
    radial-gradient(circle at top left, rgba(148, 163, 184, 0.25), transparent 45%),
    linear-gradient(135deg, #0f172a, #1e1b4b 55%, #1e1b4b);
  box-shadow:
    0 20px 45px rgba(15, 23, 42, 0.45),
    inset 0 0 0 1px rgba(148, 163, 184, 0.08);
  overflow: hidden;
}

.desktop-window__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  text-transform: uppercase;
  letter-spacing: 0.35em;
  font-size: 11px;
  color: #cbd5f5;
  border-radius: 18px 18px 0 0;
  margin: -1.5rem -1.5rem 1.5rem -1.5rem;
}

.desktop-window__title {
  font-weight: 600;
  letter-spacing: 0.45em;
  white-space: nowrap;
}

.desktop-window__breadcrumb {
  margin-left: auto;
  font-family: 'Fira Code', 'Fira Mono', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  letter-spacing: normal;
  color: #94a3b8;
  text-transform: none;
}

.desktop-window__body {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  height: calc(100% - 48px);
  gap: 1.5rem;
}

.desktop-column {
  display: flex;
  flex-direction: column;
  border-radius: 22px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(248, 250, 252, 0.1);
  backdrop-filter: blur(14px);
  padding: 1.5rem;
  box-shadow: inset 0 0 25px rgba(15, 23, 42, 0.3);
}

.desktop-column__heading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-transform: uppercase;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: #e2e8f0;
}

.desktop-column__icon {
  font-size: 2.25rem;
  line-height: 1;
}

.desktop-column__label {
  color: inherit;
}

.desktop-column__list {
  margin: 1.5rem 0 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  font-family: 'Fira Code', 'Fira Mono', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: 0.78rem;
  color: rgba(226, 232, 240, 0.92);
}

.desktop-column__list li {
  white-space: nowrap;
}

.desktop-column__item--warn {
  color: rgba(252, 211, 77, 0.95);
}

.desktop-column__item--danger {
  color: rgba(248, 113, 113, 0.95);
}

.desktop-column__footer {
  margin-top: auto;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: #94a3b8;
}

.desktop-column--grid {
  position: relative;
}

.desktop-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  font-weight: 600;
  color: #e2e8f0;
}

.desktop-grid__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
}

.desktop-grid__icon {
  font-size: 2.25rem;
}

.desktop-grid__label {
  font-family: 'Fira Code', 'Fira Mono', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  text-transform: none;
  font-size: 0.78rem;
}

.desktop-sticky {
  position: absolute;
  left: -2rem;
  bottom: 1.5rem;
  padding: 0.65rem 1.3rem;
  border-radius: 18px;
  border: 1px solid rgba(253, 230, 138, 0.7);
  background: rgba(252, 211, 77, 0.8);
  color: #92400e;
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: 0 12px 24px rgba(180, 83, 9, 0.25);
  transform: rotate(-6deg);
  white-space: nowrap;
}

.desktop-window__status {
  position: absolute;
  bottom: 1.25rem;
  left: 1.5rem;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: #94a3b8;
  font-family: 'Fira Code', 'Fira Mono', Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
}
</style>
