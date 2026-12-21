import { Plus, Layers } from 'lucide-react';
import { useId, useMemo, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { TreeItem } from '../../components/TreeItem';
import type { TreeNodeIconProps } from '../../components/TreeNodeIcon';
import { cx } from '../../components/shared/cx';
import { useIsRtl } from '../../components/shared/useIsRtl';
import './StructureTree.css';

/** `type` picks the TreeNodeIcon: the node's type (pillar, dimension, subDimension, question), never its depth (decision 20 Dec). */
export type StructureNode = { id: string; title: string; description?: string; type?: TreeNodeIconProps['type']; children?: StructureNode[] };

export interface StructureTreeProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onSelect'> {
  /** Figma `title` / `titleAr` (h3; names the tree). */
  title: ReactNode;
  treeLabel: string;
  /** Figma `hasCount`: the count Badge text, e.g. "4 Items". */
  count?: ReactNode;
  /** Figma `items` slot as data; `content=empty` when it is empty. */
  nodes: StructureNode[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: string[];
  /** Figma `content=empty`: the EmptyState text. */
  empty: { title: ReactNode; description?: ReactNode };
  /** Figma `hasAddAction`: the add button label. */
  addLabel?: string;
  onAdd?: () => void;
}

type Flat = { node: StructureNode; level: 1 | 2 | 3 | 4; parent?: string };

/** The structure tree of a builder (role tree): roving focus, ↑ ↓ move, → ← open / close (mirrored in RTL), Home / End, Enter selects. */
export function StructureTree({ title, treeLabel, count, nodes, selectedId, onSelect, defaultExpanded = [], empty, addLabel, onAdd, className, ...rest }: StructureTreeProps) {
  const id = useId();
  const [ref, isRtl] = useIsRtl<HTMLElement>();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded));
  const [focusId, setFocusId] = useState<string | undefined>(selectedId ?? nodes[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const flat = useMemo(() => {
    const out: Flat[] = [];
    const walk = (list: StructureNode[], level: number, parent?: string) => list.forEach((n) => { out.push({ node: n, level: Math.min(level, 4) as Flat['level'], parent }); if (n.children?.length && expanded.has(n.id)) walk(n.children, level + 1, n.id); });
    walk(nodes, 1);
    return out;
  }, [nodes, expanded]);
  const focus = (fid: string) => { setFocusId(fid); requestAnimationFrame(() => listRef.current?.querySelector<HTMLElement>(`[data-id="${fid}"]`)?.focus()); };
  const toggle = (nid: string) => setExpanded((s) => { const n = new Set(s); if (n.has(nid)) n.delete(nid); else n.add(nid); return n; });
  const onKey = (e: KeyboardEvent, f: Flat, i: number) => {
    const open = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const close = isRtl ? 'ArrowRight' : 'ArrowLeft';
    const has = !!f.node.children?.length;
    if (e.key === 'ArrowDown' && flat[i + 1]) focus(flat[i + 1].node.id);
    else if (e.key === 'ArrowUp' && flat[i - 1]) focus(flat[i - 1].node.id);
    else if (e.key === 'Home') focus(flat[0].node.id);
    else if (e.key === 'End') focus(flat[flat.length - 1].node.id);
    else if (e.key === open && has) { if (!expanded.has(f.node.id)) toggle(f.node.id); else if (flat[i + 1]) focus(flat[i + 1].node.id); }
    else if (e.key === close) { if (has && expanded.has(f.node.id)) toggle(f.node.id); else if (f.parent) focus(f.parent); }
    else if (e.key === 'Enter' || e.key === ' ') onSelect?.(f.node.id);
    else return;
    e.preventDefault();
  };
  return (
    <section ref={ref} aria-labelledby={id} className={cx('nl-structure-tree', className)} {...rest}>
      <div className="nl-structure-tree__header">
        <h3 id={id} className="nl-structure-tree__title">{title}</h3>
        {count && <Badge tone="info">{count}</Badge>}
      </div>
      {nodes.length ? (
        <div ref={listRef} role="tree" aria-label={treeLabel} className="nl-structure-tree__items">
          {flat.map((f, i) => (
            <TreeItem
              key={f.node.id}
              data-id={f.node.id}
              variant="builder"
              level={f.level}
              icon={f.node.type}
              title={f.node.title}
              description={f.node.description}
              hasChildren={!!f.node.children?.length}
              isExpanded={expanded.has(f.node.id)}
              isSelected={f.node.id === selectedId}
              tabIndex={f.node.id === focusId ? 0 : -1}
              onFocus={() => setFocusId(f.node.id)}
              onClick={() => { onSelect?.(f.node.id); if (f.node.children?.length) toggle(f.node.id); }}
              onKeyDown={(e) => onKey(e, f, i)}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon={Layers} surface="plain" title={empty.title} description={empty.description} />
      )}
      {addLabel && <Button variant="secondary" leadingIcon={Plus} onClick={onAdd}>{addLabel}</Button>}
    </section>
  );
}
