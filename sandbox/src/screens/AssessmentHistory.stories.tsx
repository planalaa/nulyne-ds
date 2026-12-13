import preview from '../../.storybook/preview';
import { AssessmentHistory } from './AssessmentHistory';

const meta = preview.meta({ title: 'Screens/Assessment History (ListTemplate history)', component: AssessmentHistory, parameters: { layout: 'fullscreen' }, args: { isRtl: false }, render: (_a, { globals }) => <AssessmentHistory isRtl={globals.dir === 'rtl'} /> });
export const Default = meta.story({});
