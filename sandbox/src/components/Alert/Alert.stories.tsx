import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Alert } from './Alert';
import { figmaVariants } from './Alert.variants';

type G = Record<string, unknown>;
const ACTION = { info: 'secondary', success: 'successSubtle', warning: 'warningSubtle', error: 'errorSubtle' } as const;
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({
  title: 'Components/Alert/Alert',
  component: Alert,
  args: { tone: 'info' },
  render: (args, { globals }) => <div style={width}><Alert {...args} description={sample(globals as G, 'Read-only preview. Open the editor to change it.', 'معاينة للقراءة فقط. افتح المحرر لتغييرها.')} /></div>,
});
export const Default = meta.story({});
/** All 4 Figma variants (without dir), with title, action and dismiss shown. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={(p) => (
        <div style={width}>
          <Alert {...p} title={sample(globals, 'Alert title', 'عنوان التنبيه')} description={sample(globals, 'Read-only preview.', 'معاينة للقراءة فقط.')} action={<Button variant={ACTION[p.tone]} size="sm">{sample(globals, 'Review', 'مراجعة')}</Button>} isDismissible />
        </div>
      )}
    />
  ),
});
