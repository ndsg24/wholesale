import { useTranslation } from 'react-i18next';

import { Button } from '@shop/storefront/shared/ui/atoms/button';
import type { FormKind } from '../../forms';

export function InquiryHelp({
  more,
  openForm,
  onToggle,
}: {
  more: boolean;
  openForm(kind: FormKind): void;
  onToggle(): void;
}) {
  const { t } = useTranslation('common');

  return (
    <>
      <p>{t('wholesaleInformation')}</p>
      {(!more
        ? [
            [t('minimumQuestion'), t('minimumAnswer')],
            [t('paymentQuestion'), t('paymentAnswer')],
            [t('pickupQuestion'), t('pickupAnswer')],
            [t('offerLotQuestion'), t('offerLotAnswer')],
          ]
        : [
            [t('sizesQuestion'), t('availableSizesAnswer')],
            [t('orderConfirmationQuestion'), t('orderConfirmationAnswer')],
          ]
      ).map(([question, answer]) => (
        <div className="answer" key={question}>
          <b>{question}</b>
          <p>{answer}</p>
        </div>
      ))}
      <Button variant="primary" onClick={() => openForm('wholesale')}>
        {t('wholesaleInquiry')}
      </Button>
      <div className="inquiry-links">
        <Button variant="utility" onClick={() => openForm('supplier')}>
          {t('offerInventoryLink')}
        </Button>
        <Button variant="utility" onClick={() => onToggle()}>
          {!more ? t('moreQuestions') : t('back')}
        </Button>
      </div>
    </>
  );
}
