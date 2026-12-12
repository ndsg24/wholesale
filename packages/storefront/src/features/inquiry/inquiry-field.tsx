import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { FormField } from '@shop/storefront/shared/ui/molecules/form-field';
import { type Field, type InquiryValues } from './forms';

const autocomplete: Partial<Record<Field['key'], string>> = {
  name: 'name',
  phone: 'tel',
  city: 'address-level2',
  company: 'organization',
};

export function InquiryField({ field }: { field: Field }) {
  const { t } = useTranslation('common');
  const {
    register,
    formState: { errors },
  } = useFormContext<InquiryValues>();
  const error = errors[field.key]?.message;

  return (
    <FormField
      label={t(field.label)}
      placeholder={t(field.placeholder)}
      required={field.required}
      options={field.options?.map((value) => ({ value, label: t(value) }))}
      input={{
        type: field.key === 'phone' ? 'tel' : 'text',
        autoComplete: autocomplete[field.key],
      }}
      control={register(field.key)}
      error={
        error === 'requiredField' || error === 'invalidPhone' || error === 'invalidOption'
          ? t(error)
          : undefined
      }
    />
  );
}
