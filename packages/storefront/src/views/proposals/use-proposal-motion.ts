'use client';

import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import type { DesignId } from '@shop/storefront/shared/designs/registry';

const entrances: Record<DesignId, { selector: string; from: gsap.TweenVars }> = {
  brutalist: { selector: '.lot-stamp', from: { scale: 1.12, rotation: -13 } },
  ecommerce: {
    selector: '.selection-swatches a, .wide-index .collection-index button',
    from: { y: 14 },
  },
  minimalist: { selector: '.portrait-stage', from: { clipPath: 'inset(0 0 4% 0)' } },
  modern: { selector: '.orbit-cover > img', from: { scale: 0.96, y: 8 } },
  lookbook: { selector: '.look-index .collection-index button', from: { x: 8 } },
  wholesale: { selector: '.dispatch-paper', from: { y: 12, rotation: -0.6 } },
  'in-store': { selector: '.address-sign', from: { rotation: -5, y: 7 } },
};

export function useProposalMotion(root: RefObject<HTMLElement | null>, design: DesignId) {
  useEffect(() => {
    const page = root.current;

    if (!page) {
      return;
    }

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {}, page);

      const enter = () => {
        ctx.add(() => {
          const { selector, from } = entrances[design];
          const visible = Array.from(page.querySelectorAll<HTMLElement>(selector)).filter(
            (node) => node.getClientRects().length,
          );

          if (visible.length) {
            gsap.from(visible, {
              ...from,
              stagger: 0.045,
              duration: 0.56,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
            });
          }
        });
      };

      const loader = document.querySelector<HTMLDialogElement>('dialog.route-loader');

      if (loader?.open) {
        loader.addEventListener('close', enter, { once: true });
      } else {
        enter();
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }

            observer.unobserve(entry.target);
            ctx.add(() => {
              const editorial = design === 'lookbook' || design === 'minimalist';
              gsap.fromTo(
                entry.target,
                { y: editorial ? 12 : 6, x: design === 'brutalist' ? -12 : 0, opacity: 0.74 },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  duration: editorial ? 0.65 : 0.32,
                  ease: 'power2.out',
                  clearProps: 'transform,opacity',
                },
              );
            });
          }
        },
        { threshold: 0.12 },
      );
      page.querySelectorAll('.proposal-section h2').forEach((node) => observer.observe(node));

      return () => {
        loader?.removeEventListener('close', enter);
        observer.disconnect();
        ctx.revert();
      };
    });

    return () => media.revert();
  }, [root, design]);
}
