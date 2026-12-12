import { isLanguage, languages, loadDictionary } from '@shop/storefront/shared/i18n/resources';

export function dictionaryParams() {
  return languages.map((language) => ({ language }));
}

export async function dictionaryResponse(
  _request: Request,
  { params }: { params: Promise<{ language: string }> },
) {
  const { language } = await params;

  if (!isLanguage(language)) {
    return new Response(null, { status: 404 });
  }

  return Response.json(await loadDictionary(language), {
    headers: { 'Cache-Control': 'public, max-age=0, must-revalidate' },
  });
}
