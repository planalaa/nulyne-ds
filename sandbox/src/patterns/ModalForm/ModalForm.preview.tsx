import { Button } from '../../components/Button';
import { ModalForm } from './ModalForm';
import { modalFormConfig } from './ModalForm.config';
import type { ModalFormVariantProps } from './ModalForm.variants';

/** One Figma form, in place. */
export function ModalFormSample({ form, t }: { form: ModalFormVariantProps['form']; t: (en: string, ar: string) => string }) {
  const c = modalFormConfig(form, t);
  return (
    <ModalForm open inline onClose={() => {}} size={c.size} title={c.title} footer={c.split ? null : undefined}
      secondaryAction={c.split ? undefined : <Button variant="ghost">{t('Cancel', 'إلغاء')}</Button>}
      primaryAction={c.split ? undefined : <Button type="submit">{c.submit}</Button>}>
      {c.body}
    </ModalForm>
  );
}
