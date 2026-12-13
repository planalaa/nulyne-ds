import type { HTMLAttributes, ReactNode } from 'react';
import { PillarWheelPoint } from '../PillarWheelPoint';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './PillarWheel.css';

type Tone = 'success' | 'warning' | 'error';

export interface PillarWheelProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `value` / `valueAr` in the hub, e.g. "72%". */
  value: ReactNode;
  /** Figma `label` / `labelAr` under the value, e.g. "Pillar health". */
  label: ReactNode;
  /** 4–8 pillars in order. Position comes from the index, not the value (handoff §18); the value sets the text and tone. */
  pillars: { label: string; value: string; tone: Tone }[];
  /** Figma `hasLegend`: the three status bands. */
  hasLegend?: boolean;
  /** Status names for the list and legend; defaults are Figma's copy. */
  statusLabels?: Record<Tone, string>;
}

const START = -67.5;
const STEP = 45;

/**
 * Handoff §18 PillarWheel. Point i sits on the ring at START + i × STEP degrees (0° = east, clockwise in LTR,
 * counter-clockwise in RTL). Its label goes on the outer side. The drawing is aria-hidden; a list carries the pillars.
 */
export function PillarWheel({ value, label, pillars, hasLegend = true, statusLabels, className, ...rest }: PillarWheelProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const legend: Record<Tone, string> = statusLabels ?? (isRtl ? { success: 'على المسار ≥ 70%', warning: 'معرّضة للخطر 50–69%', error: 'خارج المسار < 50%' } : { success: 'On track ≥ 70%', warning: 'At risk 50–69%', error: 'Off track < 50%' });
  const statusName = (t: Tone) => legend[t].replace(/\s*[≥<].*$|\s*\d.*$/, '');
  return (
    <div ref={ref} className={cx('nl-pillar-wheel', className)} {...rest}>
      <div className="nl-pillar-wheel__drawing" aria-hidden="true">
        <span className="nl-pillar-wheel__ring" />
        <span className="nl-pillar-wheel__needle" />
        <span className="nl-pillar-wheel__hub">
          <span className="nl-pillar-wheel__value">{value}</span>
          <span className="nl-pillar-wheel__label">{label}</span>
        </span>
        {pillars.slice(0, 8).map((p, i) => {
          const a = ((START + i * STEP) * Math.PI) / 180;
          const dx = Math.cos(a) * (isRtl ? -1 : 1);
          const dy = Math.sin(a);
          const onRight = dx > 0.001 || (Math.abs(dx) <= 0.001 && !isRtl);
          // side is logical: the label is on the outer side, which is the inline end when the point is on the right in LTR.
          const side = onRight !== isRtl ? 'end' : 'start';
          const pos = { top: `calc(50% + ${dy} * var(--_r))`, [onRight ? 'left' : 'right']: `calc(50% + ${Math.abs(dx)} * var(--_r) - var(--_dot) / 2)` } as const;
          return <PillarWheelPoint key={i} className="nl-pillar-wheel__point" style={pos} side={side} tone={p.tone} label={p.label} value={p.value} />;
        })}
      </div>
      <ul className="nl-visually-hidden">
        {pillars.map((p, i) => <li key={i}>{`${p.label}: ${p.value}, ${statusName(p.tone)}`}</li>)}
      </ul>
      {hasLegend && (
        <ul className="nl-pillar-wheel__legend">
          {(['success', 'warning', 'error'] as const).map((t) => (
            <li key={t} className="nl-pillar-wheel__legend-item"><span className={`nl-pillar-wheel__dot nl-pillar-wheel__dot--${t}`} aria-hidden="true" />{legend[t]}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
