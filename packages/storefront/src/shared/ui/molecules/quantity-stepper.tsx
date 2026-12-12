import { useTranslation } from 'react-i18next';

import { Button } from '@shop/storefront/shared/ui/atoms/button';

export function Quantity({
  value,
  onChange,
  label,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  max?: number;
}) {
  const { t: translate } = useTranslation('common');

  return (
    <div className="quantity" aria-label={translate('quantityOf') + label}>
      <Button
        variant="utility"
        type="button"
        aria-label={translate('decreaseQuantity') + label}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </Button>
      <output>{value}</output>
      <Button
        variant="utility"
        type="button"
        aria-label={translate('increaseQuantity') + label}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </Button>
    </div>
  );
}
