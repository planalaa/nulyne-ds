import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { EntityTagVariantProps } from './EntityTag.variants';
import './EntityTag.css';

type EntityType = EntityTagVariantProps['type'];

/** Letters as in Figma (codes stay Latin in RTL). */
const LETTER: Record<EntityType, string> = { pillar: 'P', goal: 'G', enabler: 'E', aspiration: 'A', mission: 'M', initiative: 'I', project: 'PR', value: 'V' };
/** Type names for the accessible name. Arabic is our translation (flag for the content owner). */
const NAME: Record<EntityType, [string, string]> = {
  pillar: ['Pillar', 'ركيزة'],
  goal: ['Goal', 'هدف'],
  enabler: ['Enabler', 'ممكّن'],
  aspiration: ['Aspiration', 'تطلّع'],
  mission: ['Mission', 'مهمة'],
  initiative: ['Initiative', 'مبادرة'],
  project: ['Project', 'مشروع'],
  value: ['Value', 'قيمة'],
};

export interface EntityTagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `type`: the letter and the colour. */
  type?: EntityType;
  /** Figma `size`: sm = letter + code, lg = 32 letter box only. */
  size?: EntityTagVariantProps['size'];
  /** Figma `label` / `labelAr`: the code (P3, G3, EN1). */
  label?: string;
}

export function EntityTag({ type = 'pillar', size = 'sm', label, className, ...rest }: EntityTagProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const name = `${NAME[type][isRtl ? 1 : 0]}${label ? ` ${label}` : ''}`;
  return (
    <span ref={ref} role="img" aria-label={name} className={cx('nl-entity-tag', `nl-entity-tag--${size}`, `nl-entity-tag--${type}`, className)} {...rest}>
      <span className="nl-entity-tag__letter" aria-hidden="true">
        {LETTER[type]}
      </span>
      {size === 'sm' && label && (
        <span className="nl-entity-tag__label" aria-hidden="true">
          {label}
        </span>
      )}
    </span>
  );
}
