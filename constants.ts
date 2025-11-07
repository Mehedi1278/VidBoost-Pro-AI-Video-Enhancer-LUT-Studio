import { Lut, Adjustments } from './types';

export const LUTS: Lut[] = [
  { id: 'teal-orange', name: 'Teal & Orange', filter: 'contrast(1.1) saturate(1.3) sepia(0.3) hue-rotate(-20deg)', previewImageUrl: 'https://picsum.photos/seed/teal/200' },
  { id: 'film-look', name: 'Film Look', filter: 'contrast(1.2) saturate(0.8) sepia(0.4)', previewImageUrl: 'https://picsum.photos/seed/film/200' },
  { id: 'warm-tone', name: 'Warm Tone', filter: 'sepia(0.5) brightness(1.05) saturate(1.1)', previewImageUrl: 'https://picsum.photos/seed/warm/200' },
  { id: 'monochrome', name: 'Monochrome', filter: 'grayscale(1)', previewImageUrl: 'https://picsum.photos/seed/mono/200' },
  { id: 'vintage', name: 'Vintage', filter: 'sepia(0.6) contrast(0.9) brightness(1.1)', previewImageUrl: 'https://picsum.photos/seed/vintage/200' },
  { id: 'vibrant', name: 'Vibrant', filter: 'saturate(1.8) contrast(1.1)', previewImageUrl: 'https://picsum.photos/seed/vibrant/200' },
  { id: 'cool-blue', name: 'Cool Blue', filter: 'contrast(1.1) saturate(1.2) hue-rotate(10deg) brightness(1.05)', previewImageUrl: 'https://picsum.photos/seed/cool/200' },
  { id: 'dramatic', name: 'Dramatic', filter: 'contrast(1.4) brightness(0.9) grayscale(0.2)', previewImageUrl: 'https://picsum.photos/seed/dramatic/200' },
];

export const DEFAULT_ADJUSTMENTS: Adjustments = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  exposure: 0,
  shadows: 0,
  highlights: 100,
  whiteBalance: 0, 
};
