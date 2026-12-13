import { ChangeElementDialog } from './ChangeElementDialog';
import { dialogTitle, elementFields, reviewerRequest } from './ChangeElementDialog.config';
import type { ChangeElementDialogVariantProps } from './ChangeElementDialog.variants';

type T = (en: string, ar: string) => string;
/** One Figma variant, in place. Arabic our own (Figma's RTL text sits in slots), for the content owner. */
export function ChangeElementDialogSample({ p, t, open = true, inline = true, onClose = () => {} }: { p: ChangeElementDialogVariantProps; t: T; open?: boolean; inline?: boolean; onClose?: () => void }) {
  const small = p.element === 'aspiration' || p.element === 'mission' || p.element === 'value'; // Modal md for aspiration, mission, value (handoff §9)
  return (
    <ChangeElementDialog open={open} inline={inline} onClose={onClose} mode={p.mode} size={small ? 'md' : 'lg'} title={dialogTitle(p, t)}
      labels={{ reason: t('Reason for this change', 'سبب هذا التغيير'), reasonPlaceholder: t('Explain the reason…', 'اشرح السبب…'), cancel: t('Cancel', 'إلغاء'), save: p.mode === 'revise' ? t('Save revision & response', 'حفظ المراجعة والرد') : t('Save to package', 'حفظ في الحزمة'), close: t('Close', 'إغلاق'), response: t('How did you address the feedback?', 'كيف عالجت الملاحظات؟'), responsePlaceholder: t('Describe how you addressed the feedback…', 'صف كيف عالجت الملاحظات…') }}
      request={reviewerRequest(t)}
      published={{ title: t('Published in v2.1', 'نُشر في الإصدار v2.1'), description: t('Read-only. To change this element, add an edit to the package from Strategy Elements.', 'للقراءة فقط. لتغيير هذا العنصر، أضف تعديلًا إلى الحزمة من عناصر الاستراتيجية.') }}>
      {elementFields(p, t)}
    </ChangeElementDialog>
  );
}
