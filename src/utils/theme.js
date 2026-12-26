/**
 * theme.js
 * Central colour themes for the city scene.
 *
 * Each theme defines the sky gradient / fog and the palette used for
 * buildings, roads, floor and lights. Keeping these together means a single
 * "preset" value can drive the whole look.
 */

export const THEME_DEFAULT = 'night';

export const THEME_DEFINITIONS = {
  night: {
    label: 'Night',
    sky: { top: '#0b1026', bottom: '#02040a', fog: '#0d1226' },
    building: {
      body: '#000000',
      edge: '#ffffff',
      windowLit: '#ffffff',
      windowDim: '#505050',
    },
    floor: '#000002',
    grid: '#121212',
    road: '#121212',
    roadLine: '#ffffff',
    streetLight: '#ffffff',
    beaconCore: '#ff3333',
    beaconHalo: '#ff0000',
  },
  dusk: {
    label: 'Dusk',
    sky: { top: '#f29e73', bottom: '#3a445e', fog: '#6a5d72' },
    building: {
      body: '#000000',
      edge: '#ffffff',
      windowLit: '#ffffff',
      windowDim: '#505050',
    },
    floor: '#000002',
    grid: '#121212',
    road: '#121212',
    roadLine: '#ffffff',
    streetLight: '#ffffff',
    beaconCore: '#ff3333',
    beaconHalo: '#ff0000',
  },
  retro: {
    label: 'Retro',
    sky: { top: '#12002e', bottom: '#ff3d81', fog: '#3d0f5e' },
    building: {
      body: '#1a0533',
      edge: '#ff2bd6',
      windowLit: '#53f7ff',
      windowDim: '#2b1a5e',
    },
    floor: '#0a0117',
    grid: '#3d1170',
    road: '#14052e',
    roadLine: '#ff2bd6',
    streetLight: '#53f7ff',
    beaconCore: '#ff2bd6',
    beaconHalo: '#ff2bd6',
  },
};

export function getTheme(preset) {
  return THEME_DEFINITIONS[preset] || THEME_DEFINITIONS[THEME_DEFAULT];
}

export function getThemePresets() {
  return Object.keys(THEME_DEFINITIONS).map(key => ({
    value: key,
    label: THEME_DEFINITIONS[key].label,
  }));
}

export default {
  THEME_DEFAULT,
  THEME_DEFINITIONS,
  getTheme,
  getThemePresets,
};
