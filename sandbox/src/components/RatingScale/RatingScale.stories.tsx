import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { RatingScale } from './RatingScale';

type G = Record<string, unknown>;
const options = (g: G) => [
  { value: 1, label: sample(g, 'Poor', 'ضعيف') },
  { value: 2, label: sample(g, 'Fair', 'مقبول') },
  { value: 3, label: sample(g, 'Good', 'جيد') },
  { value: 4, label: sample(g, 'Very Good', 'جيد جداً') },
  { value: 5, label: sample(g, 'Excellent', 'ممتاز') },
];

function Live({ g }: { g: G }) {
  const [value, setValue] = useState<number | string>(5);
  const label = options(g).find((o) => o.value === value)?.label;
  return <RatingScale title={sample(g, 'Your Rating', 'تقييمك')} options={options(g)} value={value} onChange={setValue} summary={sample(g, `Selected: ${value}/5 – ${label}`, `المحدد: ${value}/5 – ${label}`)} />;
}

const meta = preview.meta({ title: 'Components/Controls/RatingScale', component: RatingScale, args: { options: [] }, render: (_a, { globals }) => <Live g={globals} /> });
/** Figma has one variant (dir). Arrow keys move the selection. */
export const Default = meta.story({});
export const AllVariants = meta.story({});
