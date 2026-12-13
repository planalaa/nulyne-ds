import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { StrategyHouse } from './StrategyHouse';
import { StrategyHouseSample } from './StrategyHouse.preview';

const meta = preview.meta({ title: 'Patterns/Data blocks/StrategyHouse', component: StrategyHouse, parameters: { layout: 'fullscreen' }, args: { vision: '', missions: [], pillars: [], initiatives: [], enablers: [], values: [], levels: ['', '', '', '', '', '', ''] }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', padding: 'var(--nl-space-lg)' }}><StrategyHouseSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
