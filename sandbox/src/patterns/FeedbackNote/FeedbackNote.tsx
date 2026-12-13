import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './FeedbackNote.css';

export interface FeedbackNoteProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `message` / `messageAr`. */
  message: ReactNode;
  /** Figma `hasMeta` + `meta` / `metaAr`: who and when. */
  meta?: ReactNode;
  /** Figma `hasStatus`: exposed Badge. */
  status?: ReactNode;
  /** Figma `hasResponse` + `responseTitle` / `responseText` (+Ar). */
  response?: { title: ReactNode; text: ReactNode };
}

/** A reviewer's note with an optional response (an article in a review list). */
export function FeedbackNote({ title, message, meta, status, response, className, ...rest }: FeedbackNoteProps) {
  return (
    <article className={cx('nl-feedback-note', className)} {...rest}>
      <div className="nl-feedback-note__header">
        <h3 className="nl-feedback-note__title">{title}</h3>
        {status}
      </div>
      <p className="nl-feedback-note__message">{message}</p>
      {meta && <p className="nl-feedback-note__meta">{meta}</p>}
      {response && (
        <div className="nl-feedback-note__response">
          <h4 className="nl-feedback-note__response-title">{response.title}</h4>
          <p className="nl-feedback-note__message">{response.text}</p>
        </div>
      )}
    </article>
  );
}
