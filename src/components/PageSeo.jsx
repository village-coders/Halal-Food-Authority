import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://halalfoodauthority.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/hero-bg.jpg`;
const LANGUAGES = ['en', 'fr', 'de', 'es', 'it'];
const OG_LOCALES = {
  en: 'en_GB',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
  it: 'it_IT',
};

const PageSeo = ({
  pageKey,
  image,
  article = false,
  pageType = 'WebPage',
  noindex = false,
  structuredData,
}) => {
  const { t } = useTranslation();
  const location = useLocation();

  const firstSegment = location.pathname.split('/')[1];
  const currentLang = LANGUAGES.includes(firstSegment) ? firstSegment : 'en';

  // Normalize path: strip trailing slash for consistent canonical & hreflang URLs
  const normalizedPathname =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, '')
      : `/${currentLang}`;
  const pathWithoutLang = normalizedPathname.replace(/^\/(en|fr|de|es|it)/, '');

  const siteTitle = t('seo.siteTitle', 'Halal Food Authority');
  const pageTitle = t(`seo.${pageKey}.title`, siteTitle);
  const pageDescription = t(
    `seo.${pageKey}.description`,
    t('seo.siteDescription', '')
  );
  const pageKeywords = t(
    `seo.${pageKey}.keywords`,
    t('seo.defaultKeywords', '')
  );

  const fullTitle = pageTitle.includes(siteTitle)
    ? pageTitle
    : `${pageTitle} | ${siteTitle}`;

  const pageUrl = `${SITE_URL}${normalizedPathname}`;
  const ogImage = image || DEFAULT_OG_IMAGE;
  const ogLocale = OG_LOCALES[currentLang] || 'en_GB';

  // Build BreadcrumbList JSON-LD for subpages
  const pathSegments = pathWithoutLang.split('/').filter(Boolean);
  const breadcrumbSchema =
    !noindex && pathSegments.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: t('seo.breadcrumb.home', 'Home'),
              item: `${SITE_URL}/${currentLang}`,
            },
            ...pathSegments.map((segment, index) => {
              const fallbackName = segment
                .replace(/-/g, ' ')
                .replace(/\b\w/g, (l) => l.toUpperCase());
              const itemUrl = `${SITE_URL}/${currentLang}/${pathSegments
                .slice(0, index + 1)
                .join('/')}`;
              return {
                '@type': 'ListItem',
                position: index + 2,
                name: t(`seo.breadcrumb.${segment}`, fallbackName),
                item: itemUrl,
              };
            }),
          ],
        }
      : null;

  // Build WebPage / Article JSON-LD
  const pageSchema = !noindex
    ? {
        '@context': 'https://schema.org',
        '@type': article ? 'Article' : pageType,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: fullTitle,
        ...(article ? { headline: pageTitle } : {}),
        description: pageDescription,
        inLanguage: currentLang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        ...(article
          ? {
              author: { '@id': `${SITE_URL}/#organization` },
              publisher: { '@id': `${SITE_URL}/#organization` },
              image: ogImage,
            }
          : {}),
      }
    : null;

  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  return (
    <Helmet>
      {/* Basic Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} />
      {pageKeywords && <meta name="keywords" content={pageKeywords} />}
      <meta name="robots" content={robotsContent} />

      {/* Canonical */}
      {!noindex && <link rel="canonical" href={pageUrl} />}

      {/* Language Alternates */}
      {!noindex &&
        LANGUAGES.map((lang) => (
          <link
            key={lang}
            rel="alternate"
            hrefLang={lang}
            href={`${SITE_URL}/${lang}${pathWithoutLang}`}
          />
        ))}
      {!noindex && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={`${SITE_URL}/en${pathWithoutLang}`}
        />
      )}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:locale" content={ogLocale} />
      {LANGUAGES.filter((lang) => lang !== currentLang).map((lang) => (
        <meta
          key={lang}
          property="og:locale:alternate"
          content={OG_LOCALES[lang]}
        />
      ))}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@hfa_uk" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data */}
      {pageSchema && (
        <script type="application/ld+json">
          {JSON.stringify(pageSchema)}
        </script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default PageSeo;
