import { EllipsisVertical } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { IconButton } from './IconButton';
import { figmaVariants } from './IconButton.variants';

const meta = preview.meta({
  title: 'Components/Button/IconButton',
  component: IconButton,
  args: { icon: EllipsisVertical, 'aria-label': 'More actions' },
  argTypes: { icon: { control: false } },
  render: (args, { globals }) => <IconButton {...args} aria-label={args['aria-label'] === 'More actions' ? sample(globals, 'More actions', 'إجراءات أخرى') : args['aria-label']} />,
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Hover, focus and pressed are forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <IconButton {...args} {...p} aria-label={args['aria-label'] === 'More actions' ? sample(globals, 'More actions', 'إجراءات أخرى') : args['aria-label']} />} />,
});

export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Pressed = meta.story({ parameters: pseudo.pressed });
export const Disabled = meta.story({ args: { isDisabled: true } });

export const VariantPrimary = meta.story({ args: { variant: 'primary' } });
export const VariantSecondary = meta.story({ args: { variant: 'secondary' } });
export const VariantOutline = meta.story({ args: { variant: 'outline' } });
export const VariantNeutral = meta.story({ args: { variant: 'neutral' } });
export const VariantGhost = meta.story({ args: { variant: 'ghost' } });
export const VariantLink = meta.story({ args: { variant: 'link' } });
export const VariantBrand = meta.story({ args: { variant: 'brand' } });
export const VariantBrandSubtle = meta.story({ args: { variant: 'brandSubtle' } });
export const VariantErrorSubtle = meta.story({ args: { variant: 'errorSubtle' } });
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
