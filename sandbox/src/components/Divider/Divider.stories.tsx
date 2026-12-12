import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { Divider } from './Divider';
import { figmaVariants } from './Divider.variants';

const box = { display: 'flex', inlineSize: 'var(--nl-filter-bar-filter-width)', blockSize: 'var(--nl-space-2xl)', alignItems: 'center', justifyContent: 'center' } as const;

const meta = preview.meta({
  title: 'Components/Divider/Divider',
  component: Divider,
  args: { orientation: 'horizontal' },
  render: (args) => <div style={{ ...box, flexDirection: args.orientation === 'vertical' ? 'row' : 'column' }}><Divider {...args} /></div>,
});

export const Default = meta.story({});
/** Both Figma variants. */
export const AllVariants = meta.story({
  render: () => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ ...box, flexDirection: p.orientation === 'vertical' ? 'row' : 'column' }}><Divider {...p} /></div>} />,
});
export const Horizontal = meta.story({ args: { orientation: 'horizontal' } });
export const Vertical = meta.story({ args: { orientation: 'vertical' } });
