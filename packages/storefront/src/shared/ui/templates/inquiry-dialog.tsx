import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

import { Button } from '../atoms/button';
import { Dialog } from '../dialog';
import { FormPages } from '../form-pages';
import './inquiry-dialog.css';

interface InquiryDialogProps {
  title: string;
  eyebrow: string;
  closeLabel: string;
  rail: ReactNode;
  children: ReactNode;
  onClose(): void;
  className?: string;
  kind?: string;
  screen?: string;
}

export function InquiryDialog({
  title,
  eyebrow,
  closeLabel,
  rail,
  children,
  onClose,
  className,
  kind,
  screen,
}: InquiryDialogProps) {
  const { t } = useTranslation('common');

  return (
    <Dialog label={title} onClose={onClose}>
      <div
        className={['inquiry-sheet', className].filter(Boolean).join(' ')}
        data-kind={kind}
        data-screen={screen}
      >
        <aside className="inquiry-rail" aria-hidden="true">
          {rail}
        </aside>
        <div className="inquiry-content">
          <div className="inquiry-bar">
            {eyebrow}
            <Button variant="utility" onClick={onClose} aria-label={t('closeWindow')}>
              {closeLabel}
            </Button>
          </div>
          <FormPages key={kind && screen ? kind + screen : undefined}>
            <div className="inquiry-fields">
              <h2>{title}</h2>
              {children}
            </div>
          </FormPages>
        </div>
      </div>
    </Dialog>
  );
}
