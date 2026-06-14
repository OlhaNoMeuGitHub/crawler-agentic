export const extractorsByPageType = {
  list: extractListPage,
  detail: extractDetailPage,
  generic: extractGenericPage
};

export function extractListPage({ $, request, pageType, helpers }) {
  const items = [];

  $('.card, .item, article, li').each((_, element) => {
    const title = helpers.cleanText($(element).find('h2, h3, a').first().text());
    const rawHref = $(element).find('a').first().attr('href') || null;
    const href = rawHref ? helpers.normalizeUrl(rawHref) : null;

    if (title || href) {
      items.push({ title, href });
    }
  });

  return {
    sourceUrl: request.url,
    pageType,
    extractedAt: new Date().toISOString(),
    data: items.length > 0 ? { items } : null,
    warnings: items.length > 0 ? [] : ['ITEMS_NOT_FOUND']
  };
}

export function extractDetailPage({ $, request, pageType, helpers }) {
  const title = helpers.cleanText($('h1').first().text() || $('title').first().text());
  const body = helpers.cleanText($('article, main, .content, .detail, body').first().text());
  const headings = $('h2, h3')
    .map((_, element) => helpers.cleanText($(element).text()))
    .get()
    .filter(Boolean);

  return {
    sourceUrl: request.url,
    pageType,
    extractedAt: new Date().toISOString(),
    data: title || body ? { title, body, headings } : null,
    warnings: [
      ...(!title ? ['TITLE_NOT_FOUND'] : []),
      ...(!body ? ['BODY_NOT_FOUND'] : [])
    ]
  };
}

export function extractGenericPage({ $, request, pageType, helpers }) {
  const title = helpers.cleanText($('title').first().text());
  const h1 = helpers.cleanText($('h1').first().text());
  const textPreview = helpers.cleanText($('body').first().text()).slice(0, 1000);

  return {
    sourceUrl: request.url,
    pageType,
    extractedAt: new Date().toISOString(),
    data: title || h1 || textPreview ? { title, h1, textPreview } : null,
    warnings: title || h1 || textPreview ? [] : ['NO_USEFUL_DATA_FOUND']
  };
}
