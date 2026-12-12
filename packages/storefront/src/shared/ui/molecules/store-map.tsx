import { useTranslation } from 'react-i18next';

export function StoreMap() {
  const { t } = useTranslation('artwork');

  return (
    <div className="visit-map" role="img" aria-label={t('openMap')}>
      <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="560" height="320" fill="#39393d" />
        <g transform="rotate(-23 280 160)">
          {[-1, 0, 1, 2, 3].flatMap((row) =>
            [-1, 0, 1, 2, 3, 4, 5].map((column) => (
              <rect
                key={row + ':' + column}
                x={column * 110}
                y={row * 96}
                width="99"
                height="85"
                rx="4"
                fill={column % 2 ? '#222227' : '#2a2a2d'}
                stroke="#171719"
                strokeWidth="3"
              />
            )),
          )}
          <path d="M245 -170V520" stroke="var(--outlet-red)" strokeWidth="21" />
        </g>
        <circle cx="253" cy="161" r="17" fill="white" fillOpacity=".25" />
        <circle cx="253" cy="161" r="8" fill="var(--outlet-red)" stroke="white" strokeWidth="3" />
      </svg>
      <span>{t('pickupLocation')}</span>
      <small>{t('openMap')}</small>
    </div>
  );
}
