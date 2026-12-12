import { Upload } from 'lucide-react';
import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './FileUpload.css';

export interface FileUploadProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hint` / `hintAr`. */
  hint?: ReactNode;
  /** Figma `state=error`: the message, shown in place of the hint. */
  error?: string;
}

/**
 * Drop zone with a real <input type="file"> over it (handoff, Extras 12 Nov): click, keyboard and drop all
 * go through the native input. dragOver shows the fixed copy "Drop to upload".
 */
export function FileUpload({ title, hint, error, className, disabled, ...rest }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const id = useId();
  return (
    <div ref={ref} className={cx('nl-file-upload', isDragOver && 'nl-file-upload--drag-over', error && 'nl-file-upload--error', className)}>
      <Upload className="nl-file-upload__icon" aria-hidden="true" />
      <div className="nl-file-upload__text">
        <span id={`${id}-title`} className="nl-file-upload__titles">
          <span className="nl-file-upload__title nl-file-upload__title--idle">{title}</span>
          {/* Fixed copy for dragOver, word for word from Figma (154:41). */}
          <span className="nl-file-upload__title nl-file-upload__title--drop">{isRtl ? 'أفلت الملفات للرفع' : 'Drop to upload'}</span>
        </span>
        <span id={`${id}-hint`} className={cx('nl-file-upload__hint', error && 'nl-file-upload__hint--error')}>{error ?? hint}</span>
      </div>
      <input
        type="file"
        className="nl-file-upload__input"
        disabled={disabled}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-hint`}
        aria-invalid={error ? true : undefined}
        onDragEnter={() => setIsDragOver(true)}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={() => setIsDragOver(false)}
        {...rest}
      />
    </div>
  );
}
