import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Pagination } from './Pagination';

function Live() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}
const meta = preview.meta({ title: 'Components/Pagination/Pagination', component: Pagination, args: { page: 1, pageCount: 12 }, render: () => <Live /> });
/** Figma has one variant (dir). 12 pages: 1 … p−1 p p+1 … 12. */
export const Default = meta.story({});
export const AllVariants = meta.story({});
