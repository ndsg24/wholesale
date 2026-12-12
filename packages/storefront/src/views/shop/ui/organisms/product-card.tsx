import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { CartError, type CartErrorCode, type Product } from '@shop/commerce';

import { useDesign } from '@shop/storefront/shared/designs/scope';
import { Photo } from '@shop/storefront/shared/ui/atoms/design-photo';
import { productPhoto } from '@shop/storefront/entities/catalog/design-merchandising';
import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { catalogPhotoSrcSet } from '@shop/storefront/entities/catalog';
import { useProductText } from '@shop/storefront/entities/catalog/use-product-text';
import { useSelection } from '@shop/storefront/features/checkout';
import { Quantity } from '@shop/storefront/shared/ui/molecules/quantity-stepper';

export function ProductCard({
  product,
  index,
  sizeFilter,
}: {
  product: Product;
  index: number;
  sizeFilter: string;
}) {
  const design = useDesign();
  const { t: translate } = useTranslation('common');

  const { productName, colorName, colorSwatch, clp } = useProductText(product);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('');
  const [feedback, setFeedback] = useState<{
    key: 'cartAdded' | 'couldNotAdd' | CartErrorCode;
    size?: string;
  } | null>(null);
  const { mutate } = useSelection();
  const selected = sizeFilter || size || product.sizes[0];

  const add = () => {
    try {
      mutate((cart) => cart.add(product, selected, quantity));
      setFeedback({ key: 'cartAdded', size: selected });
    } catch (e) {
      setFeedback({ key: e instanceof CartError ? e.code : 'couldNotAdd' });
    }
  };

  return (
    <article className="product">
      <div className="product-photo">
        {design ? (
          <picture>
            <Photo
              name={productPhoto(product.sku, design)}
              sizes="(max-width:700px) 45vw, 24vw"
              alt={productName}
            />
          </picture>
        ) : (
          <picture>
            <source
              media="(min-width: 1600px) and (min-aspect-ratio: 21/9)"
              type="image/webp"
              sizes="min(26vw, 400px)"
              srcSet={catalogPhotoSrcSet(product.image)}
            />
            <img src={product.image} alt={productName + ' · ' + colorName} />
          </picture>
        )}
        <span className="index-badge">{String(index + 1).padStart(2, '0')}</span>
        {product.previousPrice && <span className="sale-badge">{translate('sale')}</span>}
      </div>
      <div className="product-meta">
        <b>{product.brand}</b>
        <span>
          {product.stock} <span className="wide-only">{translate('available')}</span>
          <span className="small-only">{translate('unitsAbbreviation')}</span>
        </span>
      </div>
      <h2>{productName}</h2>
      <div className="variants">
        <span>
          <i style={{ background: colorSwatch }} />
          {colorName}
        </span>
        <div>
          {product.sizes.map((option) => (
            <Button
              variant="utility"
              key={option}
              aria-label={translate('sizePrefix') + option + translate('forProduct') + productName}
              aria-pressed={selected === option}
              className={(size || sizeFilter) && selected === option ? 'chosen' : ''}
              onClick={() => setSize(option)}
              disabled={!!sizeFilter && option !== sizeFilter}
            >
              {option}
            </Button>
          ))}
        </div>
      </div>
      <strong className={'price ' + (product.previousPrice ? 'offer' : '')}>
        {clp(product.price)} {product.previousPrice && <del>{clp(product.previousPrice)}</del>}
      </strong>
      <div className="card-actions">
        <Quantity label={productName} max={product.stock} value={quantity} onChange={setQuantity} />
        <Button variant="primary" onClick={add}>
          {translate('add')}
        </Button>
      </div>
      <span role="status" className="feedback">
        {feedback ? translate(feedback.key, { size: feedback.size }) : ''}
      </span>
    </article>
  );
}
