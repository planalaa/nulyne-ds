import { Badge } from '../../components/Badge';
import { CardMeta } from '../../components/CardMeta';
import { CardMetaItem } from '../../components/CardMetaItem';
import { ProgressBar } from '../../components/ProgressBar';
import { SegmentedProgress } from '../../components/SegmentedProgress';
import { StatusBar } from '../../components/StatusBar';
import { SummaryPanel } from './SummaryPanel';
import type { SummaryPanelVariantProps } from './SummaryPanel.variants';

/** Figma samples (Arabic our own). */
export function SummaryPanelSample({ visual, t }: { visual: SummaryPanelVariantProps['visual']; t: (en: string, ar: string) => string }) {
  const v =
    visual === 'segmented' ? <SegmentedProgress count={10} value={70} hasHeader={false} aria-hidden="true" />
    : visual === 'status' ? <StatusBar label={t('Goals by status', 'الأهداف حسب الحالة')} segments={[{ tone: 'success', value: 20, label: t('On track', 'على المسار') }, { tone: 'warning', value: 8, label: t('At risk', 'معرّض للخطر') }, { tone: 'error', value: 4, label: t('Off track', 'خارج المسار') }]} />
    : <ProgressBar size="md" value={60} aria-label={t('Budget utilization', 'استخدام الميزانية')} />;
  return (
    <SummaryPanel title={t('Overall strategy health', 'الصحة العامة للاستراتيجية')} description={t('Composite score across all pillars', 'الدرجة المركّبة لكل الركائز')} badge={<Badge tone="success">{t('On track', 'على المسار')}</Badge>} value="72%" visual={v}
      footer={<CardMeta><CardMetaItem label={t('8 pillars', '8 ركائز')} /><CardMetaItem label={t('32 goals', '32 هدفاً')} /></CardMeta>} />
  );
}
