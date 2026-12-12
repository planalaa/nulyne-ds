import type { HTMLAttributes, ReactNode } from 'react';
import { RaciCell, type RaciCellProps } from '../RaciCell';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { RaciRowVariantProps } from './RaciRow.variants';
import './RaciRow.css';

const LETTERS = ['R', 'A', 'C', 'I'] as const;
/** Abbreviation titles; Arabic is our translation. */
const TITLES: Record<(typeof LETTERS)[number], [string, string]> = { R: ['Responsible', 'المسؤول عن التنفيذ'], A: ['Accountable', 'المساءل'], C: ['Consulted', 'المستشار'], I: ['Informed', 'المُبلَّغ'] };

export interface RaciRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Figma `variant`. */
  variant?: RaciRowVariantProps['variant'];
  /** Figma `action` / `actionAr` (row, note) or `columnLabel` / `columnLabelAr` (header). */
  children?: ReactNode;
  /** Row values in R, A, C, I order. */
  cells?: [RaciCellProps['state'], RaciCellProps['state'], RaciCellProps['state'], RaciCellProps['state']];
  /** Figma `note` / `noteAr`: one text across the four cells. */
  note?: ReactNode;
}

/** A <tr> of the RACI <table> (handoff). The header letters are <abbr> with their full names. */
export function RaciRow({ variant = 'row', children, cells = ['allowed', 'denied', 'none', 'allowed'], note, className, ...rest }: RaciRowProps) {
  const [ref, isRtl] = useIsRtl<HTMLTableRowElement>();
  return (
    <tr ref={ref} className={cx('nl-raci-row', `nl-raci-row--${variant}`, className)} {...rest}>
      {variant === 'header' ? (
        <>
          <th scope="col" className="nl-raci-row__action">{children}</th>
          {LETTERS.map((l) => (
            <th key={l} scope="col" className="nl-raci-row__cell nl-raci-row__letter">
              <abbr title={TITLES[l][isRtl ? 1 : 0]}>{l}</abbr>
            </th>
          ))}
        </>
      ) : (
        <>
          <th scope="row" className="nl-raci-row__action">{children}</th>
          {variant === 'note' ? (
            <td colSpan={4} className="nl-raci-row__note">{note}</td>
          ) : (
            cells.map((c, i) => (
              <td key={LETTERS[i]} className="nl-raci-row__cell">
                <RaciCell state={c} />
              </td>
            ))
          )}
        </>
      )}
    </tr>
  );
}
