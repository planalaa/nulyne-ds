import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { TableHeaderCell } from './TableHeaderCell';
import { figmaVariants } from './TableHeaderCell.variants';

const table = (cell: React.ReactNode) => (
  <table style={{ borderCollapse: 'collapse', inlineSize: 'var(--nl-filter-bar-filter-width)' }}>
    <thead><tr>{cell}</tr></thead>
  </table>
);

const meta = preview.meta({ title: 'Components/Table/TableHeaderCell', component: TableHeaderCell, args: { type: 'text', sort: 'unsorted', align: 'start' }, render: (args, { globals }) => table(<TableHeaderCell {...args}>{sample(globals, 'Name', 'الاسم')}</TableHeaderCell>) });
export const Default = meta.story({});
/** All 10 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => table(<TableHeaderCell {...p}>{sample(globals, 'Name', 'الاسم')}</TableHeaderCell>)} /> });
export const Ascending = meta.story({ args: { sort: 'ascending' } });
export const Checkbox = meta.story({ args: { type: 'checkbox' } });
