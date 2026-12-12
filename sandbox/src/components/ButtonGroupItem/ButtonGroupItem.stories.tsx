import { ChevronLeft, ChevronRight, List } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { ButtonGroupContext, ButtonGroupItem } from './ButtonGroupItem';
import { ButtonGroupItemPreview } from './ButtonGroupItemPreview';
import { figmaVariants } from './ButtonGroupItem.variants';

const meta = preview.meta({
  title: 'Components/ButtonGroup/ButtonGroupItem',
  component: ButtonGroupItem,
  args: { value: 'weekly', hasLabel: true, hasIcon: false, icon: List },
  argTypes: { icon: { control: false } },
  render: (args, { globals }) => <ButtonGroupItem {...args}>{args.children ?? sample(globals, 'Weekly', 'أسبوعي')}</ButtonGroupItem>,
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Position comes from the group; focus is forced. */
export const AllVariants = meta.story({
  render: (_args, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={(p, v) => <ButtonGroupItemPreview {...p} state={v.state} label={sample(globals, 'Weekly', 'أسبوعي')} neighbour={sample(globals, 'Monthly', 'شهري')} />}
    />
  ),
});

export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });

/** A choice group (ButtonGroup arrives in batch 5): role="radiogroup", the selected item is role="radio" aria-checked. */
export const InChoiceGroup = meta.story({
  render: (_args, { globals }) => (
    <ButtonGroupContext.Provider value={{ value: 'weekly' }}>
      <div role="radiogroup" aria-label={sample(globals, 'Period', 'الفترة')} style={{ display: 'inline-flex' }}>
        <ButtonGroupItem value="weekly">{sample(globals, 'Weekly', 'أسبوعي')}</ButtonGroupItem>
        <ButtonGroupItem value="monthly">{sample(globals, 'Monthly', 'شهري')}</ButtonGroupItem>
        <ButtonGroupItem value="yearly">{sample(globals, 'Yearly', 'سنوي')}</ButtonGroupItem>
      </div>
    </ButtonGroupContext.Provider>
  ),
});

/** An action group with icon-only items (aria-label on each). */
export const IconOnly = meta.story({
  render: (_args, { globals }) => (
    <div role="group" aria-label={sample(globals, 'Pages', 'الصفحات')} style={{ display: 'inline-flex' }}>
      <ButtonGroupItem hasLabel={false} hasIcon icon={ChevronLeft} aria-label={sample(globals, 'Previous', 'السابق')} />
      <ButtonGroupItem hasLabel={false} hasIcon icon={ChevronRight} aria-label={sample(globals, 'Next', 'التالي')} />
    </div>
  ),
});

export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
