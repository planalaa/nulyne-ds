import { useId, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { ColorSwatchVariantProps } from './ColorSwatch.variants';
import './ColorSwatch.css';

export interface ColorSwatchProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** Figma `hasLabel`. */
  hasLabel?: boolean;
  /** Figma `level`: fill chart.level.N (saved as the token key, handoff §7). */
  level?: ColorSwatchVariantProps['level'];
}

export function ColorSwatch({ label, hasLabel = true, level = 1, className, type = 'button', 'aria-label': ariaLabel, ...rest }: ColorSwatchProps) {
  const labelId = useId();
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const levelText = isRtl ? `المستوى ${level}` : `Level ${level}`;
  return (
    <div ref={ref} className={cx('nl-color-swatch', className)}>
      {hasLabel && label != null && (
        <span id={labelId} className="nl-color-swatch__label">
          {label}
        </span>
      )}
      <button
        type={type}
        className={cx('nl-color-swatch__swatch', `nl-color-swatch__swatch--level-${level}`)}
        aria-label={ariaLabel ?? `${typeof label === 'string' ? label : isRtl ? 'اللون' : 'Color'}: ${levelText}`}
        {...rest}
      />
    </div>
  );
}
