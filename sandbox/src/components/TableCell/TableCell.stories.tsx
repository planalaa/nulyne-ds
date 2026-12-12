import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { TableCell } from './TableCell';
import { TableCellSample } from './TableCell.preview';
import { figmaVariants } from './TableCell.variants';

const meta = preview.meta({
  title: 'Components/Table/TableCell',
  component: TableCell,
  render: (args, { globals }) => <table><tbody><tr><TableCell {...args} text={sample(globals, 'Human resources', 'الموارد البشرية')} /></tr></tbody></table>,
});
export const Default = meta.story({});
/** All 75 Figma variants (without dir). */
export const AllVariants = meta.story({
  render: (_a, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={(p) => (
        <table style={{ borderCollapse: 'collapse', inlineSize: 'var(--sandbox-table-preview-width)' }}>
          <tbody><tr><TableCellSample p={p} t={(en, ar) => sample(globals, en, ar)} /></tr></tbody>
        </table>
      )}
    />
  ),
});
