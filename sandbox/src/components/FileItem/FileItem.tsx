import { CircleAlert, FileText, RefreshCw, Trash2, X } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { ProgressBar } from '../ProgressBar';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { FileItemVariantProps } from './FileItem.variants';
import './FileItem.css';

export interface FileItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `fileName`. */
  fileName: string;
  /** Figma `state`; handoff `file.status`. */
  status?: FileItemVariantProps['status'];
  /** Meta line: size ("428 KB"), "Uploading… 60%" or the error. Content. */
  meta?: ReactNode;
  /** Upload progress 0–100 for `status="uploading"`. */
  progress?: number;
  /** The end button: remove (uploaded), cancel (uploading) or retry (error). */
  onAction?: () => void;
}

const ACTION = {
  uploaded: { Icon: Trash2, en: 'Remove file', ar: 'إزالة الملف' },
  uploading: { Icon: X, en: 'Cancel upload', ar: 'إلغاء الرفع' },
  error: { Icon: RefreshCw, en: 'Retry upload', ar: 'إعادة الرفع' },
} as const;

/** A file row under FileUpload. The action button's name includes the file name (Arabic action words are our translation). */
export function FileItem({ fileName, status = 'uploaded', meta, progress = 0, onAction, className, ...rest }: FileItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const { Icon: ActionIcon, en, ar } = ACTION[status];
  return (
    <div ref={ref} className={cx('nl-file-item', `nl-file-item--${status}`, className)} {...rest}>
      {status === 'error' ? <CircleAlert className="nl-file-item__icon" aria-hidden="true" /> : <FileText className="nl-file-item__icon" aria-hidden="true" />}
      <div className="nl-file-item__content">
        <bdi className="nl-file-item__name">{fileName}</bdi>
        {meta != null && (
          <span className="nl-file-item__meta" role={status === 'error' ? 'alert' : undefined}>
            {meta}
          </span>
        )}
        {status === 'uploading' && <ProgressBar value={progress} hasLabel={false} aria-label={`${isRtl ? 'رفع' : 'Uploading'} ${fileName}`} />}
      </div>
      <button type="button" className="nl-file-item__action" aria-label={`${isRtl ? ar : en}: ${fileName}`} onClick={onAction}>
        <ActionIcon aria-hidden="true" />
      </button>
    </div>
  );
}
