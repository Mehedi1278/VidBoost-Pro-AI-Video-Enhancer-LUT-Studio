export interface VideoFile {
  id: string;
  file: File;
  previewUrl: string;
  isEnhanced: boolean;
  enhancementDescription: string;
}

export interface Adjustments {
  brightness: number;
  contrast: number;
  saturate: number;
  exposure: number;
  shadows: number;
  highlights: number;
  whiteBalance: number; // -100 (cool) to 100 (warm)
}

export interface Lut {
  id: string;
  name: string;
  filter: string;
  previewImageUrl: string;
}
