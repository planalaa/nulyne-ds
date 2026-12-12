import { CircleQuestionMark, Folder, Layers, List, type LucideIcon } from 'lucide-react';
import type { SVGAttributes } from 'react';
import { cx } from '../shared/cx';
import type { TreeNodeIconVariantProps } from './TreeNodeIcon.variants';
import './TreeNodeIcon.css';

const ICON: Record<TreeNodeIconVariantProps['type'], LucideIcon> = { pillar: Layers, dimension: Folder, subDimension: List, question: CircleQuestionMark };

export interface TreeNodeIconProps extends SVGAttributes<SVGSVGElement> {
  /** Figma `type`. */
  type?: TreeNodeIconVariantProps['type'];
}

/** Decorative: the tree item names the node. */
export function TreeNodeIcon({ type = 'pillar', className, ...rest }: TreeNodeIconProps) {
  const Icon = ICON[type];
  return <Icon className={cx('nl-tree-node-icon', `nl-tree-node-icon--${type}`, className)} aria-hidden="true" {...rest} />;
}
