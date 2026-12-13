import { Target, type LucideIcon } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { FeaturedIcon } from '../../components/FeaturedIcon';
import { cx } from '../../components/shared/cx';
import './LevelLabel.css';

export interface LevelLabelProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`, e.g. "Goals". */
  label: ReactNode;
  /** The tier's icon (eye, flag, landmark, target, rocket, wrench, heart). */
  icon?: LucideIcon;
}

/** Handoff §18 LevelLabel: FeaturedIcon brand + label + a leader line towards its tier (decorative). */
export function LevelLabel({ label, icon = Target, className, ...rest }: LevelLabelProps) {
  return (
    <div className={cx('nl-level-label', className)} {...rest}>
      <FeaturedIcon icon={icon} tone="brand" />
      <span className="nl-level-label__label">{label}</span>
      <span className="nl-level-label__leader" aria-hidden="true" />
    </div>
  );
}
