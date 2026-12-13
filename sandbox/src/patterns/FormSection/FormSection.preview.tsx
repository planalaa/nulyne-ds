import { Calendar } from 'lucide-react';
import { Button } from '../../components/Button';
import { TextInput } from '../../components/TextInput';
import { Textarea } from '../../components/Textarea';
import { FormSection } from './FormSection';
import type { FormSectionVariantProps } from './FormSection.variants';

type T = (en: string, ar: string) => string;
/** Figma samples (Arabic from Figma; the date values stay as Figma has them, Latin, see F148). */
export function AssessmentInfo({ t }: { t: T }) {
  return (
    <FormSection columns={2} title={t('Assessment Information', 'معلومات التقييم')}>
      <Textarea className="nl-form-section__wide" label={t('Assessment Goal', 'هدف التقييم')} isRequired placeholder={t('Description', 'الوصف')} />
      <TextInput size="lg" type="iconInside" hasLeadingIcon leadingIcon={Calendar} label={t('Start Date', 'تاريخ البدء')} defaultValue="02-02-2026" />
      <TextInput size="lg" type="iconInside" hasLeadingIcon leadingIcon={Calendar} label={t('End Date', 'تاريخ الانتهاء')} defaultValue="02-03-2026" />
    </FormSection>
  );
}
export function FormSectionSample({ columns, t }: { columns: FormSectionVariantProps['columns']; t: T }) {
  if (columns === 2) return <AssessmentInfo t={t} />;
  return (
    <FormSection columns={1} title={t('My Profile', 'ملفي الشخصي')}>
      <TextInput size="lg" label={t('User Name', 'اسم المستخدم')} isRequired defaultValue={t('Ahmed Hassan', 'أحمد حسن')} />
      <TextInput size="lg" label={t('Email', 'البريد الإلكتروني')} isRequired defaultValue="ahmed.hassan@example.com" />
      <div className="nl-form-section__row"><span className="nl-form-section__row-label">{t('Password', 'كلمة المرور')}</span><Button variant="outline">{t('Change password', 'تغيير كلمة المرور')}</Button></div>
    </FormSection>
  );
}
