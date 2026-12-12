import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ProjectPerformanceCard } from './ProjectPerformanceCard';
import { figmaVariants } from './ProjectPerformanceCard.variants';

type G = Record<string, unknown>;
const status = { success: ['success', 'On track', 'على المسار'], warning: ['warning', 'At risk', 'معرّض للخطر'], error: ['error', 'Off track', 'خارج المسار'] } as const;
const value = { success: '91%', warning: '62%', error: '41%' } as const;
const card = (g: G, tone: keyof typeof status) => (
  <div style={{ inlineSize: 'var(--sandbox-project-card-width)' }}>
    <ProjectPerformanceCard
      title={sample(g, 'Identity Access Hardening', 'تعزيز إدارة الهوية والوصول')}
      status={<Badge tone={status[tone][0]}>{sample(g, status[tone][1], status[tone][2])}</Badge>}
      parent={sample(g, 'Trusted Data and Cyber Foundations › Establish secure and trusted data foundations', 'أسس البيانات والأمن السيبراني الموثوقة › إرساء أسس بيانات آمنة وموثوقة')}
      planned="70%"
      actual="64%"
      achievement={value[tone]}
      achievementTone={tone}
    />
  </div>
);
const meta = preview.meta({ title: 'Components/Card/ProjectPerformanceCard', component: ProjectPerformanceCard, args: { title: '', planned: '', actual: '', achievement: '' }, render: (_a, { globals }) => card(globals, 'success') });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.achievementTone)} /> });
