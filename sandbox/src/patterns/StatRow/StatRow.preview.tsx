import { CircleCheck, Copy, FileText, Timer } from 'lucide-react';
import { StatCard } from '../../components/StatCard';
import { StatRow } from './StatRow';

/** Figma sample (counts Arabic-Indic in RTL). */
export function StatRowSample({ count, t }: { count: 3 | 4 | 5 | 6; t: (en: string, ar: string) => string }) {
  const stats: [string, string, number, typeof Copy][] = [['Total Assessments', 'إجمالي التقييمات', 200, Copy], ['In Progress', 'قيد التنفيذ', 50, Timer], ['Completed', 'مكتملة', 150, CircleCheck], ['Total Pillars', 'إجمالي المحاور', 7, FileText], ['Participants', 'المشاركون', 320, FileText], ['Models', 'النماذج', 12, FileText]];
  return <StatRow>{stats.slice(0, count).map(([en, ar, n, icon]) => <StatCard key={en} title={t(en, ar)} value={t(String(n), n.toLocaleString('ar-EG'))} icon={icon} />)}</StatRow>;
}
