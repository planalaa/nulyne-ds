import type { ReactNode } from 'react';
import { Modal } from '../../components/Modal';
import { cx } from '../../components/shared/cx';
import './ModalForm.css';

export interface ModalFormProps {
  open: boolean;
  onClose: () => void;
  /** Render in place (previews). */
  inline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  title: ReactNode;
  /** The form body: fields (one column), or a StrategySplit. */
  children: ReactNode;
  /** Footer buttons (Cancel, Submit); null when the body carries its own footer (StrategySplit). */
  secondaryAction?: ReactNode;
  primaryAction?: ReactNode;
  footer?: ReactNode | null;
}

/** A form in a Modal. Each Figma `form` variant is a configuration of this shell (ModalForm.config.tsx). */
export function ModalForm({ open, onClose, inline, size = 'md', title, children, secondaryAction, primaryAction, footer }: ModalFormProps) {
  return (
    <Modal open={open} onClose={onClose} inline={inline} size={size} title={title} secondaryAction={secondaryAction} primaryAction={primaryAction} footer={footer}>
      <div className="nl-modal-form">{children}</div>
    </Modal>
  );
}

/** Two columns inside a Modal: configuration + preview (score / level scale forms). */
export function ModalFormColumns({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return <div className="nl-modal-form__columns"><div className="nl-modal-form__column">{main}</div><div className="nl-modal-form__column nl-modal-form__column--aside">{aside}</div></div>;
}

/** Create New Strategy: the step (with its own footer) on the start side, the strategy context on the end side. */
export function StrategySplit({ heading, description, children, footer, details, bottom }: { heading?: ReactNode; description?: ReactNode; children: ReactNode; footer?: ReactNode; details: { label: ReactNode; value: ReactNode }[]; bottom?: ReactNode }) {
  return (
    <div className="nl-modal-form__split">
      <div className="nl-modal-form__main">
        <div className="nl-modal-form__content">
          {heading && <div className="nl-modal-form__heading"><h3>{heading}</h3>{description && <p>{description}</p>}</div>}
          {children}
        </div>
        {footer && <div className="nl-modal-form__footer">{footer}</div>}
      </div>
      <aside className="nl-modal-form__context">
        <dl className="nl-modal-form__details">{details.map((d, i) => <div key={i}><dt>{d.label}</dt><dd>{d.value}</dd></div>)}</dl>
        {bottom && <div className="nl-modal-form__bottom">{bottom}</div>}
      </aside>
    </div>
  );
}

/** A small titled group inside a form body (e.g. "Scale Configuration", "Preview"). */
export function FormGroup({ title, children, className }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return <div className={cx('nl-modal-form__group', className)}>{title && <span className="nl-modal-form__group-title">{title}</span>}{children}</div>;
}
