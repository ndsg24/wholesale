import type { MessageKey } from '@shop/storefront/shared/i18n/resources';

export type FormKind = 'quick' | 'wholesale' | 'supplier';

export type FieldKey =
  'name' | 'phone' | 'company' | 'city' | 'category' | 'detail' | 'product' | 'volume' | 'mode';

export interface Field {
  key: FieldKey;
  label: MessageKey;
  placeholder: MessageKey;
  required?: boolean;
  options?: readonly MessageKey[];
}
const name: Field = {
  key: 'name',
  label: 'contactName',
  placeholder: 'yourName',
  required: true,
};
const phone: Field = {
  key: 'phone',
  label: 'whatsApp',
  placeholder: 'phonePlaceholder',
  required: true,
};

export const fields: Record<FormKind, Field[]> = {
  quick: [{ ...name, label: 'name' }, phone],
  wholesale: [
    name,
    { key: 'company', label: 'optionalCompany', placeholder: 'storeName' },
    phone,
    { key: 'city', label: 'city', placeholder: 'yourCity', required: true },
    {
      key: 'category',
      label: 'category',
      placeholder: 'chooseCategory',
      options: ['clothing', 'footwear', 'underwear', 'multipleCategories'],
    },
    { key: 'detail', label: 'orderDetails', placeholder: 'sizesColorsStyles' },
  ],
  supplier: [
    name,
    { key: 'company', label: 'company', placeholder: 'storeName', required: true },
    { ...phone, label: 'phone' },
    { key: 'product', label: 'product', placeholder: 'productType', required: true },
    { key: 'volume', label: 'lotVolume', placeholder: 'approximateQuantity' },
    {
      key: 'mode',
      label: 'saleMode',
      placeholder: 'preferredSaleMode',
      options: ['publicSale', 'privateSale'],
    },
  ],
};

export const flow = {
  quick: {
    title: 'quickInquiry',
    category: 'contactEyebrow',
    review: 'reviewDetails',
    submit: 'requestContact',
    image: '/design/reference-photo-2d7454b9f7729d31.png',
  },
  wholesale: {
    title: 'wholesaleOrder',
    category: 'forYourStore',
    review: 'reviewOrder',
    submit: 'reviewMyOrder',
    image: '/design/inquiry-wholesale.png',
  },
  supplier: {
    title: 'offerInventory',
    category: 'suppliersEyebrow',
    review: 'reviewLot',
    submit: 'reviewMyLot',
    image: '/design/inquiry-supplier.png',
  },
} as const;

export const emptyInquiry = {
  name: '',
  phone: '',
  company: '',
  city: '',
  category: '',
  detail: '',
  product: '',
  volume: '',
  mode: '',
} satisfies Record<FieldKey, string>;

export type InquiryValues = typeof emptyInquiry;

export function sampleInquiry(translate: (key: MessageKey) => string): InquiryValues {
  return {
    name: 'Alex Soto',
    phone: '+56 9 0000 0000',
    company: translate('sampleStore'),
    city: translate('sampleCity'),
    category: 'clothing',
    detail: translate('sampleDetail'),
    product: translate('hoodies'),
    volume: translate('sampleVolume'),
    mode: 'privateSale',
  };
}

export function displayValue(field: Field, value: string, translate: (key: MessageKey) => string) {
  const option = field.options?.find((key) => key === value);

  return option ? translate(option) : value;
}
