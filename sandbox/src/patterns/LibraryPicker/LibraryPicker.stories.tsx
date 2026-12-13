import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { LibraryPicker } from './LibraryPicker';
import { LibraryPickerSample } from './LibraryPicker.preview';
import { figmaVariants } from './LibraryPicker.variants';

const box = { inlineSize: 'var(--sandbox-modal-preview-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/LibraryPicker', component: LibraryPicker, args: { open: true, onClose: () => {}, title: '', search: { label: '' }, cancelLabel: '', addLabel: '' }, render: (_a, { globals }) => <div style={box}><LibraryPickerSample state={'results'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><LibraryPickerSample state={p.state} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
