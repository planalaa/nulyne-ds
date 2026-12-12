import { ArrowLeft, ExternalLink } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Link } from './Link';
import { figmaVariants } from './Link.variants';

const meta = preview.meta({
  title: 'Components/Link',
  component: Link,
  args: { href: '#', hasLeadingIcon: false, leadingIcon: ArrowLeft, hasTrailingIcon: false, trailingIcon: ExternalLink },
  argTypes: { leadingIcon: { control: false }, trailingIcon: { control: false } },
  render: (args, { globals }) => <Link {...args}>{args.children ?? sample(globals, 'View all', 'عرض الكل')}</Link>,
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Hover and focus are forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Link {...args} {...p}>{sample(globals, 'View all', 'عرض الكل')}</Link>} />,
});

export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const WithIcons = meta.story({ args: { hasLeadingIcon: true, hasTrailingIcon: true } });

export const VariantNeutral = meta.story({ args: { variant: 'neutral' } });
export const VariantDefault = meta.story({ args: { variant: 'default' } });
