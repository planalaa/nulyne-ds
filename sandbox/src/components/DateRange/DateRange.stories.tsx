import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { DateRange } from './DateRange';

type G = Record<string, unknown>;
const range = (g: G) => <div style={{ inlineSize: 'var(--sandbox-page-header-preview-width)', maxInlineSize: '100%' }}><DateRange startLabel={sample(g, 'Start', 'البداية')} start={sample(g, 'Apr 1, 2026', '1 أبريل 2026')} startDateTime="2026-04-01" endLabel={sample(g, 'End', 'النهاية')} end={sample(g, 'Sep 30, 2027', '30 سبتمبر 2027')} endDateTime="2027-09-30" duration={sample(g, '18 months', '18 شهراً')} /></div>;
const meta = preview.meta({ title: 'Components/Data display/DateRange', component: DateRange, args: { startLabel: '', start: '', endLabel: '', end: '' }, render: (_a, { globals }) => range(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
