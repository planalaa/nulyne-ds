import { Badge } from '../../components/Badge';
import { Link } from '../../components/Link';
import { RatingDisplay } from '../../components/RatingDisplay';
import { DetailItem } from './DetailItem';
import type { DetailItemVariantProps } from './DetailItem.variants';

/** Figma samples for each value type (Arabic from Figma: "التقييم", "للتطوير الإصدار 2.0"). */
export function DetailItemSample({ p, t }: { p: DetailItemVariantProps; t: (en: string, ar: string) => string }) {
  const label = t('Assessment', 'التقييم');
  const text = t('CMMI Development v2.0', 'CMMI للتطوير الإصدار 2.0');
  const common = { label, layout: p.layout, valueType: p.valueType, surface: p.surface };
  let item;
  if (p.valueType === 'badge') item = <DetailItem {...common}><Badge tone="info">{t('Strategic', 'استراتيجي')}</Badge></DetailItem>;
  else if (p.valueType === 'link') item = <DetailItem {...common}><Link href="#">{text}</Link></DetailItem>;
  else if (p.valueType === 'score') item = <DetailItem {...common} score="4.2" scoreMax="/ 5" level={<Badge tone="error">{t('High', 'مرتفع')}</Badge>} />;
  else if (p.valueType === 'rating') item = <DetailItem {...common}><RatingDisplay value={5} label={label} /></DetailItem>;
  else if (p.valueType === 'textBadge') item = <DetailItem {...common} badge={<Badge tone="info">{t('Strategic', 'استراتيجي')}</Badge>}>{text}</DetailItem>;
  else item = <DetailItem {...common} note={p.surface === 'highlight' ? t('Forecast +6.2% over budget', 'التوقع +6.2% فوق الميزانية') : undefined}>{text}</DetailItem>;
  return <dl style={{ margin: 0, inlineSize: p.layout === 'inline' ? 'var(--sandbox-panel-preview-width)' : 'var(--sandbox-detail-stacked-width)' }}>{item}</dl>;
}
