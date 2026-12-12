import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { ColorSwatch } from './ColorSwatch';
import { figmaVariants } from './ColorSwatch.variants';

const meta = preview.meta({
  title: 'Components/Controls/ColorSwatch',
  component: ColorSwatch,
  args: { level: 1, hasLabel: true },
  render: (args, { globals }) => <ColorSwatch {...args} label={sample(globals, 'Color', 'اللون')} />,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): level × state. */
export const AllVariants = meta.story({
  render: (args, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ColorSwatch {...args} {...p} label={sample(globals, 'Color', 'اللون')} />} />,
});
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const WithoutLabel = meta.story({ args: { hasLabel: false } });
export const Level1 = meta.story({ args: { level: 1 } });
export const Level2 = meta.story({ args: { level: 2 } });
export const Level3 = meta.story({ args: { level: 3 } });
export const Level4 = meta.story({ args: { level: 4 } });
export const Level5 = meta.story({ args: { level: 5 } });
