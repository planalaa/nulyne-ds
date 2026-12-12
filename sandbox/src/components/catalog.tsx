import { ArrowRight, EllipsisVertical, Plus, Search } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { figmaVariants as buttonVariants } from './Button/Button.variants';
import { ButtonGroupItemPreview } from './ButtonGroupItem/ButtonGroupItemPreview';
import { figmaVariants as buttonGroupItemVariants } from './ButtonGroupItem/ButtonGroupItem.variants';
import { Checkbox } from './Checkbox';
import { figmaVariants as checkboxVariants } from './Checkbox/Checkbox.variants';
import { IconButton } from './IconButton';
import { figmaVariants as iconButtonVariants } from './IconButton/IconButton.variants';
import { Link } from './Link';
import { figmaVariants as linkVariants } from './Link/Link.variants';
import { NumberInput } from './NumberInput';
import { figmaVariants as numberInputVariants } from './NumberInput/NumberInput.variants';
import { Radio } from './Radio';
import { figmaVariants as radioVariants } from './Radio/Radio.variants';
import { VariantMatrix } from './shared/VariantMatrix';
import { Textarea } from './Textarea';
import { figmaVariants as textareaVariants } from './Textarea/Textarea.variants';
import { TextInput } from './TextInput';
import { figmaVariants as textInputVariants } from './TextInput/TextInput.variants';
import { Toggle } from './Toggle';
import { figmaVariants as toggleVariants } from './Toggle/Toggle.variants';

/** Sample text: English, or Arabic when the page is RTL (Arabic samples are our own). */
const t = (en: string, ar: string) => (document.documentElement.dir === 'rtl' ? ar : en);
const fieldWidth = { inlineSize: 'var(--nl-filter-bar-filter-width)' };

/**
 * Built components shown on the sandbox Components page, keyed by Figma set name.
 * Each entry renders every Figma variant of the set (from its <Name>.variants.ts);
 * hover, focus and pressed are forced with data-nl-state.
 * Add a set here when it is built (skill build-react-component, step 4).
 */
export const catalog: Record<string, () => ReactNode> = {
  Button: () => <VariantMatrix variants={buttonVariants} render={(p) => <Button {...p} leadingIcon={Plus} trailingIcon={ArrowRight}>{t('Button', 'زر')}</Button>} />,
  IconButton: () => <VariantMatrix variants={iconButtonVariants} render={(p) => <IconButton {...p} icon={EllipsisVertical} aria-label={t('More actions', 'إجراءات أخرى')} />} />,
  ButtonGroupItem: () => (
    <VariantMatrix variants={buttonGroupItemVariants} render={(p, v) => <ButtonGroupItemPreview {...p} state={v.state} label={t('Weekly', 'أسبوعي')} neighbour={t('Monthly', 'شهري')} />} />
  ),
  Link: () => <VariantMatrix variants={linkVariants} render={(p) => <Link {...p} href="#components">{t('View all', 'عرض الكل')}</Link>} />,
  TextInput: () => (
    <VariantMatrix
      variants={textInputVariants}
      render={({ isFilled, hasError, ...p }) => (
        <div style={fieldWidth}>
          <TextInput
            {...p}
            leadingIcon={Search}
            label={t('Label', 'التسمية')}
            placeholder={p.type === 'phone' ? t('Phone number', 'رقم الهاتف') : t('Enter text', 'أدخل النص')}
            defaultValue={isFilled ? (p.type === 'phone' ? '0955 123 456' : t('Ahmed Hassan', 'أحمد حسن')) : undefined}
            error={hasError ? t('Error message', 'رسالة خطأ') : undefined}
          />
        </div>
      )}
    />
  ),
  Textarea: () => (
    <VariantMatrix
      variants={textareaVariants}
      render={({ isFilled, hasError, ...p }) => (
        <div style={fieldWidth}>
          <Textarea {...p} label={t('Description', 'الوصف')} placeholder={t('Enter description', 'أدخل الوصف')} defaultValue={isFilled ? t('Measures how well the organisation delivers its strategy.', 'يقيس مدى نجاح الجهة في تنفيذ استراتيجيتها.') : undefined} error={hasError ? t('Helper text', 'نص مساعد') : undefined} />
        </div>
      )}
    />
  ),
  NumberInput: () => <VariantMatrix variants={numberInputVariants} render={(p) => <NumberInput {...p} defaultValue={1} min={0} max={10} aria-label={t('Quantity', 'الكمية')} />} />,
  Checkbox: () => <VariantMatrix variants={checkboxVariants} render={(p) => <Checkbox {...p} label={t('Label', 'التسمية')} />} />,
  Radio: () => <VariantMatrix variants={radioVariants} render={(p) => <Radio {...p} label={t('Label', 'التسمية')} />} />,
  Toggle: () => <VariantMatrix variants={toggleVariants} render={(p) => <Toggle {...p} label={t('Label', 'التسمية')} />} />,
};
