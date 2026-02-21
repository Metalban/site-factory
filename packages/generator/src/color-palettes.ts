/**
 * Color palettes for each template style.
 *
 * Each style has 3 palette options so we can pick one per generation,
 * but we primarily use palette index 0 (the default for each style).
 */

import type { TemplateStyle, ColorPalette } from './types.js';

/** Modern: clean, minimal -- blues and greens */
const modernPalettes: ColorPalette[] = [
  { primaryColor: '#2563EB', secondaryColor: '#10B981' },  // blue-600 / emerald-500
  { primaryColor: '#0EA5E9', secondaryColor: '#14B8A6' },  // sky-500  / teal-500
  { primaryColor: '#3B82F6', secondaryColor: '#6EE7B7' },  // blue-500 / emerald-300
];

/** Corporate: authoritative, trustworthy -- navy and gold */
const corporatePalettes: ColorPalette[] = [
  { primaryColor: '#1E3A5F', secondaryColor: '#D4A843' },  // navy     / gold
  { primaryColor: '#1F2937', secondaryColor: '#B8860B' },  // gray-800 / dark goldenrod
  { primaryColor: '#0F172A', secondaryColor: '#F59E0B' },  // slate-900/ amber-500
];

/** Creative: vibrant, expressive -- purples, magentas, oranges */
const creativePalettes: ColorPalette[] = [
  { primaryColor: '#7C3AED', secondaryColor: '#F97316' },  // violet-600 / orange-500
  { primaryColor: '#DB2777', secondaryColor: '#FBBF24' },  // pink-600   / amber-400
  { primaryColor: '#8B5CF6', secondaryColor: '#EF4444' },  // violet-500 / red-500
];

const palettesMap: Record<TemplateStyle, ColorPalette[]> = {
  modern: modernPalettes,
  corporate: corporatePalettes,
  creative: creativePalettes,
};

/**
 * Get the default (first) palette for a template style.
 */
export function getPalette(style: TemplateStyle): ColorPalette {
  return palettesMap[style][0];
}

/**
 * Get a specific palette variant for a template style.
 */
export function getPaletteVariant(style: TemplateStyle, index: number): ColorPalette {
  const palettes = palettesMap[style];
  return palettes[index % palettes.length];
}

/**
 * Get all available palettes for a template style.
 */
export function getAllPalettes(style: TemplateStyle): ColorPalette[] {
  return palettesMap[style];
}
