import { AIInsightsPanel } from './AIInsightsPanel';
import type { AIInsightsPanelVariantProps } from './AIInsightsPanel.variants';

/** Figma sample, word for word (Arabic from Figma; the meta time is Arabic-Indic by the digits rule, Figma has "9:10 ص", F139). */
export function AIInsightsPanelSample({ layout, t }: { layout: AIInsightsPanelVariantProps['layout']; live?: boolean; t: (en: string, ar: string) => string }) {
  return (
    <AIInsightsPanel
      layout={layout}
      title={t('AI strategy insights', 'رؤى الاستراتيجية بالذكاء الاصطناعي')}
      meta={t('Generated from this dashboard’s data · Nov 22, 2026, 9:10 AM', 'مولّدة من بيانات هذه اللوحة، ٢٢ نوفمبر ٢٠٢٦، ٩:١٠ ص')}
      regenerateLabel={t('Regenerate', 'إعادة التوليد')}
      summary={{ label: t('AI Summary', 'ملخص الذكاء الاصطناعي'), content: <p>{t('Strategy performance is weak: overall health 55% and zero pillars on track; budget utilization is 83.8%.', 'أداء الاستراتيجية ضعيف: الصحة العامة 55% ولا توجد ركائز على المسار؛ نسبة استخدام الميزانية 83.8%.')}</p> }}
      insights={{ label: t('Insights', 'الرؤى'), content: <><p>{t('Service Modernization is the weakest pillar at 47%, with two mobile projects about six months late.', 'تحديث الخدمات هي الركيزة الأضعف بنسبة 47%، مع مشروعين للهاتف المحمول متأخرين نحو ستة أشهر.')}</p><p>{t('Trusted Infrastructure and Investment leads at 86% while using only 54% of its budget.', 'تتصدّر البنية التحتية والاستثمار الموثوق بنسبة 86% مع استخدام 54% فقط من ميزانيتها.')}</p></> }}
      recommendations={{ label: t('Recommendations', 'التوصيات'), content: <><p>{t('Add a second delivery team to Mobile Case Status Notifications.', 'إضافة فريق تنفيذ ثانٍ لمشروع إشعارات حالة الطلب عبر الهاتف.')}</p><p>{t('Release the remaining USD 10.3M for Q4 commitments.', 'إطلاق المتبقي من الميزانية البالغ 10.3 مليون دولار لالتزامات الربع الرابع.')}</p></> }}
    />
  );
}
