import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { PaginationItem } from './PaginationItem';
import { PaginationItemPreview } from './PaginationItemPreview';
import { figmaVariants } from './PaginationItem.variants';

const meta = preview.meta({ title: 'Components/Pagination/PaginationItem', component: PaginationItem, args: { isSelected: false, disabled: false }, render: (args, { globals }) => <PaginationItem {...args}>{sample(globals, '2', '2')}</PaginationItem> });
export const Default = meta.story({});
/** All 15 Figma variants (without dir): position × state. Position comes from the item's place among neighbours. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p, v) => <PaginationItemPreview {...p} state={v.state} label={sample(globals, '2', '2')} neighbour={sample(globals, '3', '3')} />} /> });
export const Selected = meta.story({ args: { isSelected: true } });
export const Disabled = meta.story({ args: { disabled: true } });
