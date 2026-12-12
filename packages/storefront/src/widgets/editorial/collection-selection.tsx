import Link from 'next/link';
import { z } from 'zod';
import { useForm, useController } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { InquiryDialog } from '@shop/storefront/shared/ui/templates/inquiry-dialog';
import './collection-selection.css';

const productLines = ['shirts', 'jeans', 'hoodies', 'sneakers'] as const;
const selectionSchema = z.object({ lines: z.array(z.enum(productLines)).min(1) });

interface Props {
  footwear: boolean;
  onConsult: (lines: string[]) => void;
  onClose: () => void;
}

export function CollectionSelection({ footwear, onConsult, onClose }: Props) {
  const storeLinks = useStoreLinks();
  const { t: translate } = useTranslation('common');

  const { t } = useTranslation('selection');
  const title = t('groups', { returnObjects: true })[footwear ? 1 : 0];
  const names = t('lines', { returnObjects: true });
  const lineName = (line: (typeof productLines)[number]) => names[productLines.indexOf(line)];
  const options = footwear ? productLines.slice(3) : productLines.slice(0, 3);
  const { control, handleSubmit } = useForm<z.infer<typeof selectionSchema>>({
    resolver: zodResolver(selectionSchema),
    defaultValues: { lines: [] },
  });
  const {
    field: { value: selected, onChange: changeSelection },
  } = useController({ control, name: 'lines' });
  const [filter, setFilter] = useState<string | null>(null);

  return (
    <InquiryDialog
      title={title}
      eyebrow={t('catalog')}
      closeLabel={t('close') + '　×'}
      onClose={onClose}
      className="collection-selection"
      rail={
        <>
          <div className="rail-photo" />
          <strong>{translate('storeLabel')}</strong>
          <p>
            {t('minimum')}
            <br />
            {t('delivery')}
          </p>
          <small>{translate('cityCountry')}</small>
        </>
      }
    >
      <p className="inquiry-intro">
        {t('intro')}
        <br />
        {t('stock')}
      </p>
      <div className="selection-tools">
        <span aria-live="polite">
          {selected.length}　{t('selection')}
        </span>
        <Button
          variant="utility"
          aria-expanded={filter !== null}
          onClick={() => setFilter(filter === null ? '' : null)}
        >
          {t('filter')}
        </Button>
      </div>
      {filter !== null && (
        <input
          type="search"
          aria-label={t('search')}
          placeholder={t('search')}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      )}
      <div className="selection-options">
        {options
          .filter((line) =>
            lineName(line)
              .toLocaleLowerCase()
              .includes((filter ?? '').toLocaleLowerCase()),
          )
          .map((line) => {
            const active = selected.includes(line);

            return (
              <Button
                variant="utility"
                key={line}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  changeSelection(
                    active ? selected.filter((item) => item !== line) : [...selected, line],
                  )
                }
              >
                <span>{lineName(line)}</span>
                <span>{active ? t('remove') : t('add')}</span>
              </Button>
            );
          })}
      </div>
      <form
        className="selection-actions"
        onSubmit={handleSubmit(({ lines }) => onConsult(lines.map(lineName)))}
      >
        <Button variant="primary" disabled={!selected.length} type="submit">
          {t('consult')}
        </Button>
        <Link className="inquiry-alt" href={storeLinks.catalog}>
          {t('all')}
        </Link>
        <Button variant="text" className="inquiry-link" onClick={() => changeSelection([])}>
          {t('clear')}
        </Button>
      </form>
    </InquiryDialog>
  );
}
