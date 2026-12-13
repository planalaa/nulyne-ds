import { GoalCell } from '../GoalCell';
import { GoalColumn } from './GoalColumn';

export const goalsSample: [string, string][] = [['Establish secure and trusted data foundations', 'إرساء أسس بيانات آمنة وموثوقة'], ['Improve infrastructure readiness', 'تحسين جاهزية البنية التحتية'], ['Modernize core network capacity', 'تحديث سعة الشبكة الأساسية'], ['Adopt shared cloud platforms', 'تبنّي منصات سحابية مشتركة']];
export function GoalColumnSample({ t }: { t: (en: string, ar: string) => string }) {
  return <GoalColumn label={t('Trusted Infrastructure and Investment goals', 'أهداف البنية التحتية والاستثمار الموثوق')}>{goalsSample.map(([en, ar]) => <GoalCell key={en}>{t(en, ar)}</GoalCell>)}</GoalColumn>;
}
