import { Box, CircleQuestionMark } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ScoreCard } from './ScoreCard';
import { figmaVariants, type ScoreCardVariantProps } from './ScoreCard.variants';

type G = Record<string, unknown>;
const level = { success: ['success', 'L 4', '\u200FL 4'], neutral: ['accent', 'L 3', '\u200FL 3'], error: ['error', 'L 2', '\u200FL 2'] } as const;
const score = { success: ['4.2', 84], neutral: ['3.1', 62], error: ['2.0', 40] } as const;
const card = (g: G, tone: ScoreCardVariantProps['tone'], isSelected = false) => (
  <div style={{ inlineSize: 'var(--sandbox-score-card-width)' }}>
    <ScoreCard
      tone={tone}
      isSelected={isSelected}
      score={score[tone][0]}
      progress={score[tone][1]}
      level={<Badge tone={level[tone][0]}>{sample(g, level[tone][1], level[tone][2])}</Badge>}
      title={sample(g, 'Leadership & Vision', 'القيادة والرؤية')}
      meta={[{ icon: CircleQuestionMark, label: sample(g, '35 Questions', '35 سؤالاً') }, { icon: Box, label: sample(g, '7 Dimensions', '7 أبعاد') }]}
    />
  </div>
);
const meta = preview.meta({ title: 'Components/Data display/ScoreCard', component: ScoreCard, args: { title: '', score: '', progress: 0 }, render: (_a, { globals }) => card(globals, 'success') });
export const Default = meta.story({});
export const Selected = meta.story({ render: (_a, { globals }) => card(globals, 'success', true) });
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.tone, p.isSelected)} /> });
