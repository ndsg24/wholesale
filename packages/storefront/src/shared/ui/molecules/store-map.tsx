import { useTranslation } from 'react-i18next';

export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Lincoy%C3%A1n+877%2C+Concepci%C3%B3n%2C+Chile';

export function StoreMap() {
  const { t } = useTranslation('artwork');

  return (
    <a
      className="visit-map"
      href={directionsUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={t('directions')}
    >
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
          <g fill="#eee" fontSize="12" fontFamily="sans-serif">
            <text x="320" y="94">
              Las Heras
            </text>
            <text x="122" y="190">
              Av. Los Carrera
            </text>
            <text transform="translate(249 150) rotate(-90)">Lincoyán</text>
          </g>
        </g>
        <circle cx="253" cy="161" r="17" fill="white" fillOpacity=".25" />
        <circle cx="253" cy="161" r="8" fill="var(--outlet-red)" stroke="white" strokeWidth="3" />
      </svg>
      <span>Conce.Outlet</span>
      <small>{t('openMap')}</small>
    </a>
  );
}
