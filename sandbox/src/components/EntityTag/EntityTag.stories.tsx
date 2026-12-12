import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { EntityTag } from './EntityTag';
import { figmaVariants, types } from './EntityTag.variants';

const CODES: Record<(typeof types)[number], string> = { pillar: 'P3', goal: 'G3', enabler: 'EN1', aspiration: 'A1', mission: 'M1', initiative: 'I2', project: 'PR4', value: 'V2' };

const meta = preview.meta({
  title: 'Components/Badge/EntityTag',
  component: EntityTag,
  args: { type: 'pillar', size: 'sm', label: 'P3' },
});

export const Default = meta.story({});

/** Every Figma variant (without dir): size × type. Codes stay Latin in RTL. */
export const AllVariants = meta.story({
  render: () => <VariantMatrix variants={figmaVariants} render={(p) => <EntityTag {...p} label={CODES[p.type]} />} />,
});

export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
