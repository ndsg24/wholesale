'use client';

import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Cart, priceOrder } from '@shop/commerce';

import { OrderLine } from './ui/organisms/order-line';
import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { useCurrency } from '@shop/storefront/shared/i18n/use-currency';
import { useSelection, useCheckoutOptions } from '@shop/storefront/features/checkout';
import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { StoreBar } from './ui/organisms/store-bar';

type Step = 1 | 2 | 3;

export function Checkout({ step }: { step: Step }) {
  const storeLinks = useStoreLinks();
  const paths = [storeLinks.cart, storeLinks.delivery, storeLinks.payment];
  const { t: translate } = useTranslation('common');

  const { cart, mutate } = useSelection();
  const router = useRouter();
  const { delivery, deliveryInput, paymentInput, submit } = useCheckoutOptions();
  const [done, setDone] = useState(false);
  const [profile, setProfile] = useState(0);
  const clp = useCurrency();
  const advance = submit(() => {
    if (step < 3) {
      router.push(paths[step]);

      return;
    }

    setDone(true);
    mutate(() => Cart.empty());
  });

  const totals = priceOrder(cart, delivery);
  const deliveryLabel =
    delivery === 'pickup' ? translate('storePickup') : translate('homeDelivery');

  return (
    <main className="store checkout">
      <StoreBar step={step} />
      <div className="checkout-body">
        <nav aria-label={translate('checkoutSteps')} className="steps">
          {[translate('cart'), translate('delivery'), translate('payment')].map((label, i) => (
            <Link
              key={label}
              href={i + 1 <= step ? paths[i] : paths[step - 1]}
              aria-current={step === i + 1 ? 'step' : undefined}
            >
              <span>{i + 1}</span> {label}
            </Link>
          ))}
        </nav>
        {done ? (
          <section className="empty">
            <small>03 / 03</small>
            <h1>{translate('simulationCompleted')}</h1>
            <p>{translate('demoCheckoutNotice')}</p>
            <Link className="primary" href={storeLinks.catalog}>
              {translate('backToCatalog')}
            </Link>
          </section>
        ) : !cart.units ? (
          <>
            <h1>{translate('yourCart')}</h1>
            <section className="empty">
              <div className="empty-index">00</div>
              <h2>{translate('emptyCart')}</h2>
              <p>{translate('exploreCatalog')}</p>
              <Link className="primary" href={storeLinks.catalog}>
                {translate('viewCatalog')}
              </Link>
            </section>
          </>
        ) : (
          <>
            <div className="checkout-title">
              <h1>
                {
                  [translate('yourCart'), translate('chooseDelivery'), translate('reviewAndPay')][
                    step - 1
                  ]
                }
              </h1>
              {step === 1 && (
                <Button
                  variant="text"
                  className="text-action"
                  onClick={() => mutate(() => Cart.empty())}
                >
                  {translate('emptyCartAction')}
                </Button>
              )}
            </div>
            <form className="checkout-grid" onSubmit={advance}>
              <div>
                {step === 2 ? (
                  <>
                    <h2>{translate('contact')}</h2>
                    <p className="sample-profile">
                      <b>{translate('sampleDetails')}</b>
                      <br />
                      {profile ? 'Camila Díaz' : 'Alex Soto'}
                      <br />
                      {profile ? 'camila@example.com' : 'alex@example.com'}
                      <br />
                      <Button
                        variant="text"
                        className="text-action"
                        onClick={() => setProfile((p) => 1 - p)}
                      >
                        {translate('switchSampleProfile')}
                      </Button>
                    </p>
                    <h2>{translate('deliveryMethod')}</h2>
                    {(['pickup', 'delivery'] as const).map((m, i) => (
                      <label className="option" key={m}>
                        <input type="radio" {...deliveryInput} value={m} />
                        <span>
                          <b>{i ? translate('homeDelivery') : translate('storePickup')}</b>
                          <small>{i ? translate('deliveryArea') : translate('pickupAnswer')}</small>
                        </span>
                        <strong>{i ? clp(3990) : translate('free')}</strong>
                      </label>
                    ))}
                  </>
                ) : (
                  <>
                    {step === 3 && (
                      <>
                        <h2>{translate('paymentMethod')}</h2>
                        {(['creditCard', 'debitCard'] as const).map((m) => (
                          <label className="option" key={m}>
                            <input type="radio" {...paymentInput} value={m} />
                            {translate(m)}
                          </label>
                        ))}
                        <h2>{translate('yourOrder')}</h2>
                      </>
                    )}
                    {cart.lines.map((line) => (
                      <OrderLine
                        key={line.sku + '-' + line.size}
                        line={line}
                        editable={step === 1}
                      />
                    ))}
                    {step === 1 && (
                      <Link className="secondary" href={storeLinks.catalog}>
                        {translate('continueShopping')}
                      </Link>
                    )}
                  </>
                )}
              </div>
              <aside className="summary">
                <h2>{translate('summary')}</h2>
                <dl>
                  <div>
                    <dt>{translate('units')}</dt>
                    <dd>{cart.units}</dd>
                  </div>
                  <div>
                    <dt>{translate('products')}</dt>
                    <dd>{clp(totals.subtotal)}</dd>
                  </div>
                  <div>
                    <dt>{deliveryLabel}</dt>
                    <dd>{totals.shipping ? clp(totals.shipping) : translate('free')}</dd>
                  </div>
                  <div className="total">
                    <dt>Total</dt>
                    <dd>
                      <small>CLP</small> {clp(totals.total)}
                    </dd>
                  </div>
                </dl>
                {step < 3 ? (
                  <Link
                    href={paths[step]}
                    className="primary"
                    onNavigate={(event) => {
                      event.preventDefault();
                      void advance();
                    }}
                  >
                    {step === 1 ? translate('continueToDelivery') : translate('continueToPayment')}
                  </Link>
                ) : (
                  <Button variant="primary" type="submit">
                    {translate('confirmSimulation')}
                  </Button>
                )}
                <p>{translate('demoPurchase')}</p>
              </aside>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
