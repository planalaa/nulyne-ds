import { Award, Briefcase, Lightbulb, Target } from 'lucide-react';
import { goalsSample } from '../GoalColumn/GoalColumn.preview';
import { StrategyHouse } from './StrategyHouse';

/** Figma sample, shortened to 4 pillars (Figma has 8). Arabic from Figma where shown, the rest our own. */
export function StrategyHouseSample({ t }: { t: (en: string, ar: string) => string }) {
  const pillars: [string, string][] = [['Trusted Infrastructure and Investment', 'البنية التحتية والاستثمار الموثوق'], ['Customer and Workforce Value', 'قيمة المتعاملين والقوى العاملة'], ['Workforce and Service Continuity', 'استمرارية القوى العاملة والخدمات'], ['Inclusive Service Delivery', 'تقديم خدمات شاملة']];
  return (
    <StrategyHouse
      levels={[t('Vision', 'الرؤية'), t('Missions', 'الرسالات'), t('Pillars', 'الركائز'), t('Goals', 'الأهداف'), t('Initiatives', 'المبادرات'), t('Enablers', 'الممكّنات'), t('Values', 'القيم')]}
      vision={t('Trusted, accessible public services that every customer can reach easily and rely on.', 'خدمات حكومية موثوقة وميسّرة يصل إليها كل متعامل بسهولة ويعتمد عليها.')}
      missions={[t('Modernize how services are delivered across every channel', 'تطوير طريقة تقديم الخدمات عبر كل القنوات'), t('Invest responsibly in trusted infrastructure and sustainable operations', 'الاستثمار بمسؤولية في بنية تحتية موثوقة وعمليات مستدامة'), t('Equip our people and partners to serve every customer reliably and inclusively', 'تمكين موظفينا وشركائنا من خدمة كل متعامل بموثوقية وشمول')]}
      pillars={pillars.map(([en, ar]) => ({ label: t(en, ar), goals: goalsSample.slice(0, 3).map(([ge, ga]) => t(ge, ga)) }))}
      initiatives={[
        { title: t('Strategic', 'استراتيجية'), icon: Target, items: [t('Partner Ecosystem Expansion', 'توسيع منظومة الشركاء'), t('Neighborhood Delivery Partnerships', 'شراكات التقديم في الأحياء'), t('Mobile Service Adoption', 'تبنّي خدمات الجوال')] },
        { title: t('Operational', 'تشغيلية'), icon: Briefcase, items: [t('Reliable Service Operations', 'عمليات خدمة موثوقة'), t('Critical Service Continuity', 'استمرارية الخدمات الحيوية'), t('Frontline Surge Readiness', 'جاهزية الخطوط الأمامية للذروة')] },
        { title: t('Excellence', 'تميّز'), icon: Award, items: [t('Customer Journey Simplification', 'تبسيط رحلة المتعامل'), t('Voice of Customer Integration', 'دمج صوت المتعامل'), t('Service Benefits Verification', 'التحقق من منافع الخدمات')] },
        { title: t('Foundational', 'تأسيسية'), icon: Lightbulb, items: [t('Trusted Data and Cyber Foundations', 'أسس البيانات والأمن السيبراني الموثوقة'), t('Infrastructure Readiness', 'جاهزية البنية التحتية'), t('Benefits Measurement Readiness', 'جاهزية قياس المنافع')] },
      ]}
      enablers={[t('Leadership and governance', 'القيادة والحوكمة'), t('Skilled and engaged people', 'كفاءات بشرية ماهرة ومتحفزة'), t('Data and digital platforms', 'البيانات والمنصات الرقمية'), t('Performance management', 'إدارة الأداء')]}
      values={[t('Customer first', 'المتعامل أولاً'), t('Integrity', 'النزاهة'), t('Inclusion', 'الشمول'), t('Accountability', 'المساءلة'), t('Collaboration', 'التعاون')]}
    />
  );
}
