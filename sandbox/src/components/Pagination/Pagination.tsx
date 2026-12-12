import type { HTMLAttributes } from 'react';
import { PaginationItem } from '../PaginationItem';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './Pagination.css';

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** Handoff: current page, 1-based. */
  page: number;
  pageCount: number;
  onPageChange?: (page: number) => void;
}

/** More than 7 pages: 1 … p−1 p p+1 … last (handoff). */
function pages(page: number, count: number): (number | '…')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const mid = [page - 1, page, page + 1].filter((p) => p > 1 && p < count);
  return [1, ...(mid[0] > 2 ? ['…' as const] : []), ...mid, ...(mid[mid.length - 1] < count - 1 ? ['…' as const] : []), count];
}

/** <nav aria-label="Pagination"> of PaginationItems; page numbers follow the locale digits (Arabic-Indic in Arabic). Arabic words are our translation. */
export function Pagination({ page, pageCount, onPageChange, className, ...rest }: PaginationProps) {
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const fmt = new Intl.NumberFormat(isRtl ? 'ar-EG' : 'en');
  const go = (p: number) => onPageChange?.(Math.min(pageCount, Math.max(1, p)));
  return (
    <nav ref={ref} aria-label={isRtl ? 'التنقل بين الصفحات' : 'Pagination'} className={cx('nl-pagination', className)} {...rest}>
      <PaginationItem disabled={page <= 1} onClick={() => go(page - 1)}>
        {isRtl ? 'السابق' : 'Previous'}
      </PaginationItem>
      {pages(page, pageCount).map((p, i) =>
        p === '…' ? (
          <PaginationItem key={`e${i}`} disabled aria-hidden="true" tabIndex={-1} className="nl-pagination__ellipsis">
            …
          </PaginationItem>
        ) : (
          <PaginationItem key={p} isSelected={p === page} aria-label={`${isRtl ? 'الصفحة' : 'Page'} ${fmt.format(p)}`} onClick={() => go(p)}>
            {fmt.format(p)}
          </PaginationItem>
        ),
      )}
      <PaginationItem disabled={page >= pageCount} onClick={() => go(page + 1)}>
        {isRtl ? 'التالي' : 'Next'}
      </PaginationItem>
    </nav>
  );
}
