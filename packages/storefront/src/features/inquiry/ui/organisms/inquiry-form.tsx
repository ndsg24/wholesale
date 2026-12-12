import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { InquiryField } from '../../inquiry-field';
import { fields, flow, sampleInquiry, type FormKind, type InquiryValues } from '../../forms';

interface Props {
  kind: FormKind;
  inquirySubject: string;
  openForm(kind: FormKind): void;
  onPrivacy(): void;
  onReview(values: InquiryValues): void;
}

export function InquiryForm({ kind, inquirySubject, openForm, onPrivacy, onReview }: Props) {
  const { t } = useTranslation('common');
  const form = useFormContext<InquiryValues>();
  const formFields = fields[kind];
  const fieldRows = Array.from({ length: Math.ceil(formFields.length / 2) }, (_, row) =>
    formFields.slice(row * 2, row * 2 + 2),
  );

  return (
    <>
      {inquirySubject && <p>{inquirySubject}</p>}
      <p className="inquiry-intro">
        {kind === 'quick' ? (
          <>
            {t('enterContactDetails')}
            <br />
            {t('whatsAppCallback')}
          </>
        ) : (
          t('requiredFields')
        )}
      </p>
      <form noValidate onSubmit={form.handleSubmit(onReview)}>
        {fieldRows.map((row) => (
          <div className="inquiry-field-row" key={row[0].key}>
            {row.map((field) => (
              <InquiryField key={field.key} field={field} />
            ))}
          </div>
        ))}
        {kind === 'quick' && <p className="inquiry-minimum">{t('minimumQuantity')}</p>}
        <Button variant="primary" type="submit">
          {t(flow[kind].submit)}
        </Button>
      </form>
      {kind === 'quick' && (
        <div className="inquiry-more">
          <Button variant="secondary" className="inquiry-alt" onClick={() => openForm('wholesale')}>
            {t('completeWholesaleOrder')}
          </Button>
          <Button variant="text" className="inquiry-link" onClick={() => openForm('supplier')}>
            {t('offerLot')}
          </Button>
        </div>
      )}
      <footer className="inquiry-foot">
        {kind === 'quick' && (
          <p>
            {t('consentFirstLine')}
            <br />
            {t('consentSecondLine')}
          </p>
        )}
        <div className="inquiry-links">
          <Button variant="utility" onClick={() => onPrivacy()}>
            {t('viewPrivacy')}
          </Button>
          <Button variant="utility" onClick={() => form.reset(sampleInquiry(t))}>
            {t('useSample')}
          </Button>
        </div>
      </footer>
    </>
  );
}
