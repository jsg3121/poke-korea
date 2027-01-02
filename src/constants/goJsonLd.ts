import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from '~/constants/seo.constant'

interface GoWebPageJsonLdParams {
  name: string
  description: string
  path: string
  /** 홈 다음 단계부터 현재 페이지까지 */
  trail: ReadonlyArray<{ name: string; path: string }>
}

export const getGoWebPageJsonLd = ({
  name,
  description,
  path,
  trail,
}: GoWebPageJsonLdParams): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name,
  description,
  url: `${SITE_URL}${path}`,
  inLanguage: 'ko-KR',
  isPartOf: {
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: SITE_URL },
      ...trail.map((step, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: step.name,
        item: `${SITE_URL}${step.path}`,
      })),
    ],
  },
  image: OG_IMAGE_URL,
})
