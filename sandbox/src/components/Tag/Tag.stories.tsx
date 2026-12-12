import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Tag } from './Tag';
import { figmaVariants } from './Tag.variants';

const meta = preview.meta({
  title: 'Components/Badge/Tag',
  component: Tag,
  args: { isRemovable: true, disabled: false },
  render: (args, { globals }) => <Tag {...args}>{sample(globals, 'Digital', 'رقمي')}</Tag>,
});

export const Default = meta.story({});

/** Every Figma variant (without dir): state. Hover and focus are on the remove button. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Tag {...args} {...p}>{sample(globals, 'Digital', 'رقمي')}</Tag>} />,
});

export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Disabled = meta.story({ args: { disabled: true } });
export const NotRemovable = meta.story({ args: { isRemovable: false } });
