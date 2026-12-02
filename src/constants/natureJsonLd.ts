export const NATURE_WEBPAGE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: '포켓몬 성격표',
  description:
    '포켓몬 성격 25종 중 20종은 능력치 하나가 10% 오르고 다른 하나가 10% 내려가요. 성격별 상승·하락 능력치를 한 표로 확인하세요. 체력(HP)은 변하지 않아요.',
  url: 'https://poke-korea.com/nature',
  inLanguage: 'ko-KR',
  isPartOf: {
    '@type': 'WebSite',
    name: '포케 코리아',
    url: 'https://poke-korea.com',
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: 'https://poke-korea.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '포켓몬 성격표',
        item: 'https://poke-korea.com/nature',
      },
    ],
  },
  image: 'https://poke-korea.com/assets/image/ogImage.png',
}
