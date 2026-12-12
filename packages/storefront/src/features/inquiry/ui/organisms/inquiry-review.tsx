import { useTranslation } from 'react-i18next';

import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { fields, displayValue, type FormKind, type InquiryValues } from '../../forms';

interface Props {
  kind: FormKind;
  values: InquiryValues;
  onEdit(): void;
  onFailure(): void;
  onConfirm(): void;
}

export function InquiryReview({ kind, values, onEdit, onFailure, onConfirm }: Props) {
  const { t } = useTranslation('common');

  return (
    <>
      <p>{t('demoSubmission')}</p>
      <dl className="form-review">
        {fields[kind].map((field) => (
          <div key={field.key}>
            <dt>{t(field.label)}</dt>
            <dd>{displayValue(field, values[field.key], t) || t('unspecified')}</dd>
          </div>
        ))}
      </dl>
      <Button variant="primary" onClick={() => onConfirm()}>
        {t('confirmSimulation')}
      </Button>
      <div className="inquiry-links">
        <Button variant="utility" onClick={() => onEdit()}>
          {t('editDetails')}
        </Button>
        <Button variant="utility" onClick={() => onFailure()}>
          {t('simulateConnectionFailure')}
        </Button>
      </div>
    </>
  );
}
