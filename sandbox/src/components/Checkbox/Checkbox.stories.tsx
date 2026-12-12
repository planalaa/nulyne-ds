import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Checkbox } from './Checkbox';
import { figmaVariants } from './Checkbox.variants';

const meta = preview.meta({
  title: 'Components/Controls/Checkbox',
  component: Checkbox,
  args: { hasLabel: true, checked: false },
  render: (args, { globals }) => <Checkbox {...args} label={args.label ?? sample(globals, 'Label', 'التسمية')} />,
});

export const Default = meta.story({});

/** Every Figma variant (without dir): checked × state. Hover and focus are forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Checkbox {...args} {...p} label={sample(globals, 'Label', 'التسمية')} />} />,
});

export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Disabled = meta.story({ args: { disabled: true } });
export const WithoutLabel = meta.story({ args: { hasLabel: false, 'aria-label': 'Select row' } });

export const CheckedFalse = meta.story({ args: { checked: false } });
export const CheckedTrue = meta.story({ args: { checked: true } });
export const CheckedIndeterminate = meta.story({ args: { checked: 'indeterminate' } });
