import { VisionRoof } from './VisionRoof';

/** Figma sample; "·" becomes "،" in Arabic; counts Arabic-Indic, years in a period Latin as Figma ("2023 → 2027"). */
export function VisionRoofSample({ t }: { t: (en: string, ar: string) => string }) {
  return <VisionRoof overline={t('Strategy vision', 'رؤية الاستراتيجية')} vision={t('Trusted, accessible public services that every customer can reach easily and rely on.', 'خدمات حكومية موثوقة وميسّرة يصل إليها كل متعامل بسهولة ويعتمد عليها.')} period="2023 → 2027" counts={t('8 pillars · 32 goals · 20 initiatives · 40 projects', '٨ ركائز، ٣٢ هدفاً، ٢٠ مبادرة، ٤٠ مشروعاً')} />;
}
