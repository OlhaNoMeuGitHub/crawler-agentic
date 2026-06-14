export function classifyPage({ $, request, siteConfig }) {
  const configuredPageTypes = siteConfig.pageTypes || {};
  const order = siteConfig.pageTypeOrder || Object.keys(configuredPageTypes);

  for (const pageType of order) {
    const rule = configuredPageTypes[pageType];
    if (!rule) continue;

    if (typeof rule.match === 'function' && rule.match({ $, request, siteConfig })) {
      return pageType;
    }

    if (rule.urlIncludes && request.url.includes(rule.urlIncludes)) {
      return pageType;
    }

    if (rule.urlRegex && new RegExp(rule.urlRegex).test(request.url)) {
      return pageType;
    }

    if (rule.selector && $(rule.selector).length > 0) {
      return pageType;
    }
  }

  return 'generic';
}
