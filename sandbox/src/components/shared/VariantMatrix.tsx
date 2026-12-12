import type { ReactNode } from 'react';
import type { FigmaVariant } from './variants';
import './VariantMatrix.css';

/**
 * Shows every Figma variant of a set. Interaction states (hover, focus, pressed) are forced with
 * data-nl-state on the wrapper; component CSS matches it next to :hover / :focus-visible / :active.
 * data-nl-state is a preview hook only, not part of the component API.
 */
export function VariantMatrix<P>({ variants, render }: { variants: FigmaVariant<P>[]; render: (props: P, variant: FigmaVariant<P>) => ReactNode }) {
  return (
    <div className="nl-matrix">
      {variants.map((v) => (
        <figure key={v.name} className="nl-matrix__cell">
          <div className="nl-matrix__stage" data-nl-state={v.state}>
            {render(v.props, v)}
          </div>
          <figcaption className="nl-matrix__label">{v.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
