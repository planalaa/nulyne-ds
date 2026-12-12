import { ArrowRight, Plus } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Button } from './Button';
import { figmaVariants } from './Button.variants';

const meta = preview.meta({
  title: 'Components/Button/Button',
  component: Button,
  args: { hasLeadingIcon: true, leadingIcon: Plus, hasTrailingIcon: false, trailingIcon: ArrowRight },
  argTypes: { leadingIcon: { control: false }, trailingIcon: { control: false } },
  render: (args, { globals }) => <Button {...args} children={args.children ?? sample(globals, 'Button', 'زر')} />,
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Hover, focus and pressed are forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Button {...args} {...p} children={args.children ?? sample(globals, 'Button', 'زر')} />} />,
});

export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Pressed = meta.story({ parameters: pseudo.pressed });
export const Disabled = meta.story({ args: { isDisabled: true } });
export const Loading = meta.story({ args: { isLoading: true } });
export const WithTrailingIcon = meta.story({ args: { hasLeadingIcon: false, hasTrailingIcon: true } });

export const VariantPrimary = meta.story({ args: { variant: 'primary' } });
export const VariantSecondary = meta.story({ args: { variant: 'secondary' } });
export const VariantOutline = meta.story({ args: { variant: 'outline' } });
export const VariantNeutral = meta.story({ args: { variant: 'neutral' } });
export const VariantGhost = meta.story({ args: { variant: 'ghost' } });
export const VariantLink = meta.story({ args: { variant: 'link' } });
export const VariantBrand = meta.story({ args: { variant: 'brand' } });
export const VariantBrandSubtle = meta.story({ args: { variant: 'brandSubtle' } });
export const VariantSuccessSubtle = meta.story({ args: { variant: 'successSubtle' } });
export const VariantWarningSubtle = meta.story({ args: { variant: 'warningSubtle' } });
export const VariantErrorSubtle = meta.story({ args: { variant: 'errorSubtle' } });
export const VariantError = meta.story({ args: { variant: 'error' } });
export const VariantErrorOutline = meta.story({ args: { variant: 'errorOutline' } });
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
