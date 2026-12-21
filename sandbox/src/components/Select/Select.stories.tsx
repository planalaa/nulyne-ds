import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Select, type SelectProps } from './Select';
import { figmaVariants } from './Select.variants';

type G = Record<string, unknown>;
const opts = (g: G) => [
  { value: 'a', label: sample(g, 'Plan A', 'الخطة أ') },
  { value: 'b', label: sample(g, 'Plan B', 'الخطة ب') },
  { value: 'c', label: sample(g, 'Plan C', 'الخطة ج') },
];
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };

function Live(props: Partial<SelectProps> & { g: G }) {
  const { g, ...rest } = props;
  const [value, setValue] = useState<string | string[] | undefined>(rest.type === 'multi' ? ['a', 'b'] : undefined);
  return <div style={width}><Select label={sample(g, 'Member of', 'عضو في')} placeholder={sample(g, 'Select an option', 'اختر خياراً')} options={opts(g)} value={value} onChange={setValue} {...rest} /></div>;
}

const meta = preview.meta({ title: 'Components/Select/Select', component: Select, args: { options: [] }, render: (_a, { globals }) => <Live g={globals} /> });
export const Default = meta.story({});
/** Every Figma variant (without dir): type × size × state. Focus (= open) is forced. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={({ isFilled, hasError, ...p }) => (
        <div style={width}>
          <Select {...p} label={sample(globals, 'Member of', 'عضو في')} placeholder={sample(globals, 'Select an option', 'اختر خياراً')} options={opts(globals)} value={isFilled ? (p.type === 'multi' ? ['a'] : 'a') : undefined} error={hasError ? sample(globals, 'Error message', 'رسالة خطأ') : undefined} />
        </div>
      )}
    />
  ),
});
export const Multi = meta.story({ render: (_a, { globals }) => <Live g={globals} type="multi" /> });
export const Small = meta.story({ render: (_a, { globals }) => <Live g={globals} size="sm" /> });
/** state=error: `error` with no text shows `helperText` as the error message, even without `hasHelperText` (Figma 20 Dec). */
export const ErrorFromHelperText = meta.story({ render: (_a, { globals }) => <Live g={globals} error helperText={sample(globals, 'Please Select Pillar Type', 'يرجى اختيار نوع المحور')} /> });
