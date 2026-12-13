import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { StatusBarSegment } from './StatusBarSegment';
import { figmaVariants } from './StatusBarSegment.variants';

const box = { display: 'flex', inlineSize: 'var(--sandbox-segment-preview-width)', blockSize: 'var(--sandbox-status-bar-height)' };
const meta = preview.meta({ title: 'Components/Data display/StatusBarSegment', component: StatusBarSegment, args: { value: 1 }, render: (args) => <div style={box}><StatusBarSegment {...args} /></div> });
export const Default = meta.story({});
/** All 14 Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><StatusBarSegment tone={p.tone} value={1} /></div>} /> });
