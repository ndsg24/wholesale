export { languageProxy as proxy } from '@shop/storefront/runtime/language-proxy';

export const config = { matcher: [{ source: '/:path*', has: [{ type: 'query', key: 'lang' }] }] };
