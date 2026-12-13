import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { AnalysisDetail } from './AnalysisDetail';
import { AnalysisDetailSample } from './AnalysisDetail.preview';
import { figmaVariants } from './AnalysisDetail.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Activity and analysis/AnalysisDetail', component: AnalysisDetail, args: { code: '', title: '', summary: { heading: '', content: null }, gaps: { heading: '', content: null }, recommendations: { heading: '', content: null } }, render: (_a, { globals }) => <div style={box}><AnalysisDetailSample mode={'edit'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><AnalysisDetailSample mode={p.mode} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
