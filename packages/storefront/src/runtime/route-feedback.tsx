'use client';

import { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { animate } from 'framer-motion/dom/mini';
import { useTranslation } from 'react-i18next';

import { connectPressFeedback } from '@shop/storefront/shared/ui/press-feedback';
import { waitForPage } from '@shop/storefront/shared/ui/page-readiness';

function RouteCommit() {
  const path = usePathname();
  const query = useSearchParams().toString();
  useLayoutEffect(() => {
    window.dispatchEvent(new Event('storefront:commit'));
  }, [path, query]);

  return null;
}

export function RouteFeedback() {
  const overlay = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation('loading');
  useEffect(connectPressFeedback, []);
  useLayoutEffect(() => {
    const panel = overlay.current!;
    const track = panel.querySelector<HTMLElement>('.load-feed')!;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let pending: AbortController | undefined;
    let feed: ReturnType<typeof animate> | undefined;
    const key = (url: URL) => url.pathname + url.search;
    let settled = key(new URL(location.href));

    function updateFeed() {
      feed?.cancel();
      feed = undefined;

      if (panel.open && motion.matches) {
        feed = animate(
          track,
          { transform: ['translateX(-100%)', 'translateX(320%)'] },
          { duration: 1.1, repeat: Infinity, ease: 'linear' },
        );
      }
    }

    function show() {
      // The server renders an open dialog so the loading screen paints before hydration.
      if (panel.open && !panel.matches(':modal')) {
        panel.close();
      }

      if (!panel.open) {
        panel.showModal();
      }

      updateFeed();
    }

    function ready() {
      pending?.abort();
      const request = new AbortController();
      pending = request;
      settled = key(new URL(location.href));
      void waitForPage(request.signal).finally(() => {
        if (request.signal.aborted) {
          return;
        }

        panel.close();
        updateFeed();
      });
    }

    function navigate(event: Event) {
      const destination = key(new URL((event as CustomEvent<string>).detail, location.href));

      if (destination === settled) {
        if (panel.open) {
          ready();
        }

        return;
      }

      pending?.abort();
      show();
    }

    function restore(event: PageTransitionEvent) {
      if (event.persisted) {
        ready();
      }
    }

    window.addEventListener('storefront:navigate', navigate);
    window.addEventListener('storefront:commit', ready);
    window.addEventListener('pageshow', restore);
    motion.addEventListener('change', updateFeed);
    show();
    ready();

    return () => {
      pending?.abort();
      feed?.cancel();
      panel.close();
      window.removeEventListener('storefront:navigate', navigate);
      window.removeEventListener('storefront:commit', ready);
      window.removeEventListener('pageshow', restore);
      motion.removeEventListener('change', updateFeed);
    };
  }, []);

  return (
    <>
      <dialog
        open
        className="route-loader"
        ref={overlay}
        aria-labelledby="route-loading-label"
        onCancel={(event) => event.preventDefault()}
      >
        <div className="load-imprint">
          <span className="load-track" aria-hidden="true">
            <i className="load-feed" />
          </span>
          <span className="load-label" id="route-loading-label">
            {t('status')}
          </span>
        </div>
      </dialog>
      <Suspense fallback={null}>
        <RouteCommit />
      </Suspense>
    </>
  );
}
