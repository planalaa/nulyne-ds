import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Avatar } from './Avatar';
import { figmaVariants } from './Avatar.variants';

type G = Record<string, unknown>;
const person = (g: G) => ({ name: sample(g, 'Sara Ali', 'سارة علي'), initials: sample(g, 'SA', 'سع') });

const meta = preview.meta({ title: 'Components/Avatar/Avatar', component: Avatar, args: { type: 'initials', variant: 'subtle', size: 'md', name: 'Sara Ali' }, render: (args, { globals }) => <Avatar {...args} {...person(globals)} /> });
export const Default = meta.story({});
/** Every Figma variant (without dir): type × variant × size. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Avatar {...p} {...person(globals)} />} /> });
export const Solid = meta.story({ args: { variant: 'solid' } });
export const Icon = meta.story({ args: { type: 'icon' } });
export const ImagePlaceholder = meta.story({ args: { type: 'image' } });
export const WithStatus = meta.story({ args: { status: 'online', size: 'lg' } });
