import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './QuestionFields.css';

export interface QuestionFieldsProps extends HTMLAttributes<HTMLDivElement> {
  /** Question text (Textarea, required), Figma `hasHelpText` help Textarea, and the answer-type Select. */
  question: ReactNode;
  helpText?: ReactNode;
  answerType: ReactNode;
  /** Figma `hasEvidence` + `evidenceLabel`: the evidence rows (Checkbox + Required toggle each). */
  evidenceLabel?: ReactNode;
  evidence?: ReactNode;
}

/** The fields of a question in the assessment builder. */
export function QuestionFields({ question, helpText, answerType, evidenceLabel, evidence, className, ...rest }: QuestionFieldsProps) {
  const id = useId();
  return (
    <div className={cx('nl-question-fields', className)} {...rest}>
      {question}
      {helpText}
      {answerType}
      {evidence && (
        <div role="group" aria-labelledby={id} className="nl-question-fields__evidence">
          <span id={id} className="nl-question-fields__label">{evidenceLabel}</span>
          <div className="nl-question-fields__rows">{evidence}</div>
        </div>
      )}
    </div>
  );
}

/** One evidence row: the show Checkbox at the start, the Required toggle at the end. */
export function EvidenceRow({ show, required }: { show: ReactNode; required: ReactNode }) {
  return <div className="nl-question-fields__row">{show}{required}</div>;
}
