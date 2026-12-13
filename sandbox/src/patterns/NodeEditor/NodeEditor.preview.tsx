import { SortableItem } from '../../components/SortableItem';
import { TextInput } from '../../components/TextInput';
import { Textarea } from '../../components/Textarea';
import { NodeEditor } from './NodeEditor';
import type { NodeEditorVariantProps } from './NodeEditor.variants';

type T = (en: string, ar: string) => string;
/** Figma sample (Arabic from Figma for the title, description and list title; the rest our own). */
export function NodeEditorSample({ content, t }: { content: NodeEditorVariantProps['content']; live?: boolean; t: T }) {
  return (
    <NodeEditor
      title={t('Edit Dimension', 'تعديل البُعد')} description={t('Configure the details for this Dimension.', 'اضبط تفاصيل هذا البُعد.')}
      deleteLabel={t('Delete dimension', 'حذف البُعد')}
      fields={<>
        <TextInput size="lg" label={t('Dimension Name', 'اسم البُعد')} isRequired defaultValue={t('Strategy & Governance', 'الاستراتيجية والحوكمة')} />
        <Textarea label={t('Description', 'الوصف')} isRequired hasCounter maxLength={500} defaultValue={t('Evaluates the effectiveness of top-level management.', 'يقيّم فعالية الإدارة العليا.')} />
      </>}
      childrenTitle={t('Sub-Dimensions List', 'قائمة الأبعاد الفرعية')} addChildLabel={t('Add Sub-Dimension', 'إضافة بُعد فرعي')}
      childItems={content === 'filled' ? <><li><SortableItem title={t('Project Planning', 'تخطيط المشاريع')} /></li><li><SortableItem title={t('Project Management', 'إدارة المشاريع')} /></li></> : undefined}
      emptyText={t('No Sub-Dimensions yet.', 'لا توجد أبعاد فرعية بعد.')}
    />
  );
}
