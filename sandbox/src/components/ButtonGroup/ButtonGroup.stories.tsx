import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { ButtonGroupItem } from '../ButtonGroupItem';
import { sample } from '../shared/story';
import { ButtonGroup } from './ButtonGroup';

type G = Record<string, unknown>;
const items = (g: G) => [
  ['weekly', sample(g, 'Weekly', 'أسبوعي')],
  ['monthly', sample(g, 'Monthly', 'شهري')],
  ['quarterly', sample(g, 'Quarterly', 'ربع سنوي')],
];

function Choice({ g }: { g: G }) {
  const [value, setValue] = useState('weekly');
  return (
    <ButtonGroup value={value} onChange={setValue} size="md" aria-label={sample(g, 'Period', 'الفترة')}>
      {items(g).map(([v, l]) => (
        <ButtonGroupItem key={v} value={v}>
          {l}
        </ButtonGroupItem>
      ))}
    </ButtonGroup>
  );
}

const meta = preview.meta({ title: 'Components/ButtonGroup/ButtonGroup', component: ButtonGroup, render: (_a, { globals }) => <Choice g={globals} /> });
/** Figma has one variant (dir). Single choice: radiogroup, arrow keys move the choice. */
export const Default = meta.story({});
export const AllVariants = meta.story({});
