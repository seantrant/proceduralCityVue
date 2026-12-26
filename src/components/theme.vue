<template>
  <transition name="panel">
    <aside
      v-if="openWindow"
      class="option-panel"
      :style="panelStyle"
    >
      <p>Theme</p>
      <ul class="noselect">
        <li class="panel-row">
          <span class="panel-key">Preset</span>
          <select v-model="theme">
            <option
              v-for="preset in presets"
              :key="preset.value"
              :value="preset.value"
            >
              {{ preset.label }}
            </option>
          </select>
        </li>
      </ul>
    </aside>
  </transition>
</template>

<script>
import { getThemePresets } from '@/utils/theme';

export default {
  name: 'Theme',
  data() {
    const scene = this.$store.state.sceneView || {};
    const atmosphere = scene.atmosphere || {};
    return {
      isSyncingFromStore: false,
      theme: atmosphere.preset || 'night',
      presets: getThemePresets(),
    };
  },
  computed: {
    openWindow() {
      const item = (this.$store.state.nav.items || []).find(n => n.name === 'theme');
      return !!(item && item.open);
    },
    panelIndex() {
      const openPanels = (this.$store.state.nav.items || []).filter(n => n.open);
      return openPanels.findIndex(n => n.name === 'theme');
    },
    panelStyle() {
      return {
        '--panel-index': this.panelIndex < 0 ? 0 : this.panelIndex,
      };
    },
  },
  watch: {
    '$store.state.sceneView.atmosphere': {
      handler(newVal) {
        const next = newVal || {};
        this.isSyncingFromStore = true;
        this.theme = next.preset || 'night';
        this.$nextTick(() => {
          this.isSyncingFromStore = false;
        });
      },
      deep: true,
    },
    theme(newVal) {
      if (this.isSyncingFromStore) return;
      if (!newVal) return;
      this.$store.commit('sceneView/updateAtmosphere', { preset: newVal });
    },
  },
};
</script>

<!-- reuse shared option-panel styles -->
<style scoped lang="scss">
@use "./optionsPanel.scss" as *;

.option-panel{
  ul{
    list-style:none;
    margin:0;
    padding:1rem 0 0;

    li{
      margin-bottom:10px;
    }
  }
}
</style>
