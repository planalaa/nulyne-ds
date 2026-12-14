import { Badge } from '../../components/Badge';
import { AnalysisCardSample } from '../AnalysisCard/AnalysisCard.preview';
import { EditionEntry } from '../EditionTimelineEntry/EditionTimelineEntry.preview';
import { EditionTimeline } from './EditionTimeline';

type T = (en: string, ar: string) => string;
/** Figma sample: Q4 (not ended), Q3 (published, with its AnalysisCard), Q2 (published, collapsed). Arabic from Figma's jump strip. */
export function EditionTimelineSample({ t }: { t: T }) {
  const st = { published: t('Published', 'منشور'), notPublished: t('Not published', 'غير منشور'), notEnded: t('Not ended yet', 'لم ينتهِ بعد') };
  return (
    <EditionTimeline
      label={t('Editions', 'الإصدارات')}
      jumpLabel={t('Jump to an edition', 'انتقل إلى إصدار')}
      year={t('2026', '2026')}
      jumps={[
        { label: t('Q1', 'ر1'), href: '#q1', status: 'published', statusLabel: st.published },
        { label: t('Q2', 'ر2'), href: '#q2', status: 'published', statusLabel: st.published },
        { label: t('Q3', 'ر3'), href: '#q3', status: 'published', statusLabel: st.published },
        { label: t('Q4', 'ر4'), href: '#q4', status: 'notEnded', statusLabel: st.notEnded },
      ]}
      legend={[{ status: 'published', label: st.published }, { status: 'notPublished', label: st.notPublished }, { status: 'notEnded', label: st.notEnded }]}
      yearBadge={<Badge variant="solid">{t('2026', '2026')}</Badge>}
    >
      <EditionEntry type="notEnded" q={4} t={t} hasRailTop={false} />
      <EditionEntry type="published" q={3} t={t} content={<AnalysisCardSample t={t} />} />
      <EditionEntry type="published" q={2} t={t} hasRailBottom={false} />
    </EditionTimeline>
  );
}
