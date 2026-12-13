import { Button } from '../../components/Button';
import { FormFooter } from '../../components/FormFooter';
import { PageHeader } from '../../components/PageHeader';
import { AssessmentInfo } from '../FormSection/FormSection.preview';
import { FormPage } from './FormPage';

/** Figma sample (Arabic from Figma; the version "2.0" stays Latin). */
export function FormPageSample({ t }: { t: (en: string, ar: string) => string }) {
  return (
    <FormPage
      header={<PageHeader title={t('CMMI Development v2.0', 'تطوير CMMI الإصدار 2.0')} description={t('Configure participant selection and assignment scope for your assessment', 'اضبط اختيار المشاركين ونطاق التكليف لتقييمك')} />}
      footer={<FormFooter layout="bar" cancelAction={<Button variant="ghost" size="lg">{t('Cancel', 'إلغاء')}</Button>} primaryAction={<Button size="lg" type="submit">{t('Review Assessment', 'مراجعة التقييم')}</Button>} />}
      onSubmit={(e) => e.preventDefault()}
    >
      <AssessmentInfo t={t} />
    </FormPage>
  );
}
