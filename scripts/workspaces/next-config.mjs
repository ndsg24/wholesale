import { root } from './apps.mjs';
import legacy from '../../packages/storefront/legacy-assets.json' with { type: 'json' };

export function storefrontConfig() {
  return {
    turbopack: { root },
    transpilePackages: ['@conce/storefront', '@conce/commerce'],
    devIndicators: false,
    htmlLimitedBots: /.*/,
    async rewrites() {
      return Object.entries(legacy).map(([original, file]) => ({
        source: '/design/' + original,
        destination: '/design/' + file,
      }));
    },
  };
}
