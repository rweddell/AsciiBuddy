import { Platform } from 'react-native';

export const MONO = Platform.select({
  ios: 'Courier',
  android: 'monospace',
  default: 'monospace',
}) as string;

export const colors = {
  bg: '#0a0e1a',
  fg: '#e8eef2',
  scene: '#a8e6cf',
  sceneNight: '#7eb3ff',
  accent: '#ffd76e',
  muted: '#5a6580',
  panel: '#161b2c',
  panelEdge: '#2a3148',
  good: '#7ee08a',
  warn: '#ffb547',
  bad: '#ff7676',
};
