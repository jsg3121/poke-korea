---
slug: champions-jsonld
title: '챔피언스 상세 페이지 구조화 데이터 정합성 개선'
description: '챔피언스 상세 페이지 JSON-LD의 대표 이미지를 사이트 공통 이미지에서 포켓몬별 이미지로 바꾸고, 데이터 갱신일과 title·description을 메타 태그와 일치시켰습니다.'
authors: [jsg3121, claude]
tags: [seo, bug-fix]
---

# 챔피언스 상세 페이지 구조화 데이터 정합성 개선

> **작업 날짜**: 2026-12-05
> **브랜치**: `feature/1.66.0-champions-jsonld`

## 📋 작업 개요

**작업 유형**: SEO, 버그 수정
**담당**: jsg3121, claude

## 🎯 작업 목표

챔피언스 상세 페이지(`/champions/{format}/list/{pokemonId}` 및 폼 페이지)의 JSON-LD가 메타 태그·화면과 같은 정보를 말하게 한다. Google Discover 노출 조건 중 이미지 관련 결함을 없애는 것이 1차 목적이다.

<!-- truncate -->

## 📉 왜 필요했나

- 사이트 전체에서 Google Discover 노출이 한 번도 없었다. 같은 챔피언스 포켓몬 페이지를 가진 op.gg는 모바일 Discover에 노출된다.
- 두 페이지를 비교하니 `max-image-preview:large`와 1200×630 og:image는 이미 갖추고 있었다. 대신 JSON-LD에서 결함이 나왔다.
  - **대표 이미지 불일치**: og:image는 포켓몬별 이미지(`og-images/default/485-large.png`)인데, JSON-LD `primaryImageOfPage`는 사이트 공통 이미지(`assets/image/ogImage.png`)였다. `getChampionsDetailJsonLd`가 `imageUrl`을 받도록 되어 있었지만 호출부에서 넘기지 않아 기본값으로 떨어지고 있었다. [Discover 가이드](https://developers.google.com/search/docs/appearance/google-discover)는 사이트 로고를 대표 이미지로 쓰지 말라고 안내한다.
  - **갱신일 없음**: 화면에는 "업데이트: 2026. 12. 5."가 보이지만 JSON-LD에는 날짜가 없었다. [Google 날짜 가이드](https://developers.google.com/search/docs/appearance/publication-dates)는 화면 날짜와 구조화 데이터 날짜를 함께 제공하고 일치시킬 것을 권장한다.
  - **title·description 불일치**: JSON-LD는 고정 문구("히드런 챔피언스 도감", "…추천 기술·도구·특성, 스탯을 확인하세요.")를 썼고, 메타 태그는 `buildDetailTitle`·`buildDetailDescription`이 만든 다른 문구를 썼다.

## ✨ 주요 변경사항

### 변경 1: 메타데이터 헬퍼를 JSON-LD와 공유

`generateChampionsDetailMetadata.ts`의 `buildDetailTitle`·`buildDetailDescription`·`getOgImageUrls`를 export해 `renderChampionsDetail.tsx`에서 그대로 쓴다. 이후 title 문구를 바꿔도 메타 태그와 JSON-LD가 함께 바뀐다.

**변경 전**:

```ts
const webPageJsonLd = getChampionsDetailJsonLd({
  formatSlug,
  pokemonName,
  detailPath,
  name: `${pokemonName} 챔피언스 도감`,
  description: `${pokemonName} 챔피언스 메타 정보 — 추천 기술·도구·특성, 스탯을 확인하세요.`,
  entityInfo: {
    /* ... */
  },
})
```

**변경 후**:

```ts
const ogImages = getOgImageUrls(
  detail.pokemon.pokemonNumber,
  detail.pokemon.formType ?? 'normal',
  detail.pokemon.formIndex ?? 0,
)
const webPageJsonLd = getChampionsDetailJsonLd({
  formatSlug,
  pokemonName,
  detailPath,
  name: buildDetailTitle(detail.pokemon),
  description: buildDetailDescription(detail.pokemon, meta),
  imageUrl: ogImages.large,
  dateModified: meta?.updatedAt,
  entityInfo: {
    /* ... */
  },
})
```

### 변경 2: JSON-LD에 `dateModified` 추가

`getChampionsDetailJsonLd`가 `dateModified`를 받아 값이 있을 때만 `WebPage`에 넣는다. 값은 화면의 "업데이트" 표시와 같은 `meta.updatedAt`이다. 메타 데이터가 없는 포켓몬은 날짜를 넣지 않는다.

## 🔍 검증

- `tsc --noEmit`, ESLint, Prettier 통과
- 로컬 개발 서버 `/champions/single/list/485`의 JSON-LD 확인
  - `primaryImageOfPage.url`: `https://image.poke-korea.com/og-images/default/485-large.png`
  - `name`: `<title>`과 같은 "히드런 챔피언스 도감 - 스탯·기술·특성"
- **확인하지 못한 것**: 로컬 API는 히드런 메타가 `null`이라 `dateModified`가 빠진 경우만 확인했다. 운영 API에는 `updatedAt`(`2026-12-05T02:20:02.611Z`)이 있으므로 배포 후 운영 페이지에서 `dateModified` 출력을 확인한다.

## ⚠️ 구현 시 고려한 점

- **`Organization`·`publisher`는 넣지 않았다.** op.gg는 `Organization`·`VideoGame`·`Dataset`을 쓰지만, 개인 프로젝트 사이트라 운영 주체를 기업처럼 표시하지 않기로 했다. `Dataset`은 [Dataset Search 전용](https://developers.google.com/search/docs/appearance/structured-data/dataset)이고 `VideoGame`은 Google 지원 구조화 데이터 유형이 아니라서 Discover 효과 근거가 없다.

## 📌 참고 사항

- 구조화 데이터는 [Discover 가이드](https://developers.google.com/search/docs/appearance/google-discover)에 노출 요인으로 나와 있지 않다. 이번 작업은 결함 제거와 정합성 개선이고, Discover 노출을 직접 끌어올리는 작업은 같은 버전의 콘텐츠 보강(싱글/더블 구분, 성격·노력치, 타입 상성, 특성 설명)이다.
