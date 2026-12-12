import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { CartError, type CartErrorCode, type CartLine } from '@shop/commerce';

import { useDesign } from '@shop/storefront/shared/designs/scope';
import { Photo } from '@shop/storefront/shared/ui/atoms/design-photo';
import { productPhoto } from '@shop/storefront/entities/catalog/design-merchandising';
import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { useProductText } from '@shop/storefront/entities/catalog/use-product-text';
import { useSelection } from '@shop/storefront/features/checkout';
import { Quantity } from '@shop/storefront/shared/ui/molecules/quantity-stepper';

export function OrderLine({ line, editable }: { line: CartLine; editable: boolean }) {
  const design = useDesign();
  const { t: translate } = useTranslation('common');

  const { mutate } = useSelection();
  const { product } = line;
  const { productName, colorName, colorSwatch, clp } = useProductText(product);
  const [error, setError] = useState<CartErrorCode | 'invalidQuantity' | null>(null);

  const updateLine = (size: string, quantity: number) => {
    try {
      mutate((cart) => cart.remove(line.sku, line.size).add(product, size, quantity));
      setError(null);
    } catch (cause) {
      setError(cause instanceof CartError ? cause.code : 'invalidQuantity');
    }
  };

  return (
    <article className="order-line">
      {design ? (
        <Photo name={productPhoto(product.sku, design)} sizes="110px" alt={productName} />
      ) : (
        <img src={product.image} alt={productName} />
      )}
      <div className="line-details">
        <small>{product.brand}</small>
        <h3>{productName}</h3>
        <p>
          <i style={{ background: colorSwatch }} /> {colorName} · {clp(product.price)}
          {' ' + translate('perUnit')}
        </p>
        {editable ? (
          <div className="size-list">
            {translate('size') + ' '}{' '}
            {product.sizes.map((size) => (
              <Button
                variant="utility"
                aria-pressed={size === line.size}
                key={size}
                onClick={() => updateLine(size, line.quantity)}
              >
                {size}
              </Button>
            ))}
          </div>
        ) : (
          <p>
            {translate('sizePrefix')}
            {line.size} × {line.quantity}
          </p>
        )}
      </div>
      <div className="line-price">
        <strong>{clp(product.price * line.quantity)}</strong>
        {editable && (
          <>
            <Quantity
              label={productName}
              value={line.quantity}
              max={product.stock}
              onChange={(quantity) => updateLine(line.size, quantity)}
            />
            <Button
              variant="text"
              className="text-action"
              onClick={() => mutate((cart) => cart.remove(line.sku, line.size))}
            >
              {translate('remove')}
            </Button>
          </>
        )}
      </div>
      {error && <small role="alert">{translate(error)}</small>}
    </article>
  );
}
