import { Check } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Badge } from './Badge';
import { figmaVariants } from './Badge.variants';

const meta = preview.meta({
  title: 'Components/Badge/Badge',
  component: Badge,
  args: { variant: 'subtle', tone: 'neutral' },
  render: (args, { globals }) => <Badge {...args}>{sample(globals, 'Badge', 'شارة')}</Badge>,
});

export const Default = meta.story({});

/** Every Figma variant (without dir): 3 variants × 7 tones, plus the selectable chip's 5 states. Selected shows the check icon (handoff §7; Figma fix F67). */
export const AllVariants = meta.story({
  render: (_args, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={({ variant, tone, isSelected, disabled }) =>
        variant === 'selectable' ? (
          <Badge variant="selectable" aria-pressed={isSelected} disabled={disabled} hasLeadingIcon={isSelected} leadingIcon={Check}>
            {sample(globals, 'Badge', 'شارة')}
          </Badge>
        ) : (
          <Badge variant={variant} tone={tone}>
            {sample(globals, 'Badge', 'شارة')}
          </Badge>
        )
      }
    />
  ),
});

export const Subtle = meta.story({ args: { variant: 'subtle' } });
export const Outline = meta.story({ args: { variant: 'outline' } });
export const Solid = meta.story({ args: { variant: 'solid' } });
export const Selectable = meta.story({ render: (_a, { globals }) => <Badge variant="selectable" aria-pressed={false}>{sample(globals, 'Badge', 'شارة')}</Badge> });
export const SelectableHover = meta.story({ ...Selectable.input, parameters: pseudo.hover });
export const SelectableFocus = meta.story({ ...Selectable.input, parameters: pseudo.focusVisible });
export const SelectableSelected = meta.story({ render: (_a, { globals }) => <Badge variant="selectable" aria-pressed hasLeadingIcon leadingIcon={Check}>{sample(globals, 'Badge', 'شارة')}</Badge> });
export const SelectableDisabled = meta.story({ render: (_a, { globals }) => <Badge variant="selectable" disabled>{sample(globals, 'Badge', 'شارة')}</Badge> });
