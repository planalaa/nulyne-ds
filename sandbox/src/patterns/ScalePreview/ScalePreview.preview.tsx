import { LevelItem } from '../LevelItem';
import { ScalePreview } from './ScalePreview';
import type { ScalePreviewVariantProps } from './ScalePreview.variants';

/** Figma sample (Arabic title from Figma; ranges Latin as percentages and scores). */
export function ScalePreviewSample({ type, t }: { type: ScalePreviewVariantProps['type']; live?: boolean; t: (en: string, ar: string) => string }) {
  const levels: [string, string, string][] = [['Initial', 'مبدئي', '0–20%'], ['Repeatable', 'قابل للتكرار', '21–40%'], ['Defined', 'محدّد', '41–60%'], ['Managed', 'مُدار', '61–80%'], ['Optimized', 'محسَّن', '81–100%']];
  return (
    <ScalePreview type={type} title={t('1–5 Scale', 'مقياس 1–5')} typeLine={t('Type: Range', 'النوع: نطاق')} rangeLine={t('Range: 1–5', 'النطاق: 1–5')}
      levels={levels.map(([en, ar, r], i) => <LevelItem key={en} level={(i + 1) as 1 | 2 | 3 | 4 | 5} label={`${t(en, ar)} (${r})`} />)} />
  );
}
