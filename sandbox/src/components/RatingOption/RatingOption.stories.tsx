import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { RatingOption, RatingScaleContext } from './RatingOption';
import { figmaVariants } from './RatingOption.variants';

/** RatingScale (batch 5) owns the radiogroup and the selected value; this stand-in gives the same context. */
function InGroup({ selected, children }: { selected: boolean; children: React.ReactNode }) {
  return (
    <div role="radiogroup" aria-label="Rating">
      <RatingScaleContext.Provider value={{ value: selected ? 5 : undefined }}>{children}</RatingScaleContext.Provider>
    </div>
  );
}

const meta = preview.meta({
  title: 'Components/Controls/RatingOption',
  component: RatingOption,
  args: { value: 5 },
  render: (args, { globals }) => <InGroup selected={false}><RatingOption {...args} label={sample(globals, 'Excellent', 'ممتاز')} /></InGroup>,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): state. selected comes from RatingScale's context. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <InGroup selected={p.isSelected}><RatingOption value={5} label={sample(globals, 'Excellent', 'ممتاز')} /></InGroup>} />,
});
export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Selected = meta.story({ render: (args, { globals }) => <InGroup selected><RatingOption {...args} label={sample(globals, 'Excellent', 'ممتاز')} /></InGroup> });
