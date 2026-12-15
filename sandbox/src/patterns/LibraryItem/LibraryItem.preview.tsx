import { useState } from 'react';
import { Badge } from '../../components/Badge';
import { Link } from '../../components/Link';
import { LibraryItem } from './LibraryItem';
import type { LibraryItemVariantProps } from './LibraryItem.variants';

type T = (en: string, ar: string) => string;
export type LibraryEntry = { en: string; ar: string; tags: string[]; den: string; dar: string };
export const pillars: LibraryEntry[] = [
  { en: 'Security', ar: 'الأمن', tags: ['Security', 'IT'], den: 'Information security and data protection', dar: 'أمن المعلومات وحماية البيانات' },
  { en: 'Governance', ar: 'الحوكمة', tags: ['GRC'], den: 'Organizational governance and compliance', dar: 'الحوكمة المؤسسية والامتثال' },
  { en: 'Operations', ar: 'العمليات', tags: ['OPS'], den: 'Operational processes and management', dar: 'العمليات التشغيلية وإدارتها' },
  { en: 'Incident Response', ar: 'الاستجابة للحوادث', tags: ['IR'], den: 'Preparation and management of security incidents', dar: 'الاستعداد للحوادث الأمنية وإدارتها' },
];
/** One library entry (Figma sample; Arabic from Figma for "الأمن" and its description, the rest our own; tags are Latin codes). */
export function Entry({ e, t, layout = 'default', selected, onChange }: { e: LibraryEntry; t: T; layout?: LibraryItemVariantProps['layout']; selected: boolean; onChange?: (v: boolean) => void }) {
  return (
    <LibraryItem layout={layout} isSelected={selected} onSelectedChange={onChange} title={t(e.en, e.ar)}
      tags={<>{e.tags.map((tag) => <Badge key={tag} tone="info">{tag}</Badge>)}</>}
      description={t(e.den, e.dar)}
      meta={layout === 'default' ? <>{t('Created By:', 'أنشئ بواسطة:')} <Link href="#creator">Organisation A</Link></> : t('Created By: Organisation A', 'أنشئ بواسطة: Organisation A')}
      previewLabel={t(`Preview ${e.en}`, `معاينة ${e.ar}`)} />
  );
}
export function LibraryItemSample({ p, t }: { p: LibraryItemVariantProps; t: T }) {
  const [sel, setSel] = useState(p.isSelected);
  return <ul style={{ margin: 0, padding: 0 }}><Entry e={pillars[0]} t={t} layout={p.layout} selected={sel} onChange={setSel} /></ul>;
}
