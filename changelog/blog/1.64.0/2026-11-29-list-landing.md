---
slug: list-landing
title: '도감 목록 타입별·세대별 페이지에 전용 제목과 소개 추가'
description: '도감 목록의 타입별·세대별 필터 페이지가 필터와 무관한 숨김 제목만 갖던 문제를 고쳐 필터별 H1과 소개 문장을 보여주고, 타입 필터 칩 옆에 타입 상성 페이지 링크를 추가했습니다.'
authors: [jsg3121, claude]
tags: [seo, feature-improvement]
---

# 도감 목록 타입별·세대별 페이지에 전용 제목과 소개 추가

> **작업 날짜**: 2026-11-29
> **브랜치**: `feature/1.64.0-list-landing`

## 📋 작업 개요

**작업 유형**: SEO / 기능 개선
**담당**: jsg3121, claude

## 🎯 작업 목표

`/list?type=…`, `/list?generation=…` 페이지가 "○○ 타입 포켓몬", "N세대 포켓몬" 검색에 맞는 페이지라는 것을 본문에서도 드러내 검색 노출 대비 클릭을 늘린다. 타입 상성 페이지(`/type-effectiveness/[type]`)와는 "상성"과 "포켓몬 목록"으로 역할을 나눈다.

<!-- truncate -->

## 📉 왜 필요했나

Search Console 최근 28일(2026-10-29 ~ 2026-11-26, 2026-11-29 조회) 기준으로, 도감 목록 필터 페이지는 노출이 크지만 클릭이 적었다.

| 페이지 묶음 | 페이지 수 | 노출 | 클릭 | CTR |
| --- | --: | --: | --: | --: |
| `/list?type=…` | 19 | 82,110 | 520 | 0.63% |
| `/list?generation=…` | 7 | 10,597 | 75 | 0.71% |

- "에스퍼타입"(노출 1,701, 4.8위)은 `/list?type=PSYCHIC`이 받는데 클릭은 2회다. 비슷한 의도의 "독타입"(노출 2,168)은 `/type-effectiveness/poison`이 받는다. 같은 성격의 질의가 두 페이지로 나뉘고, 양쪽 모두 CTR이 낮다.
- "N세대 포켓몬" 질의는 평균 7~8위, CTR 0.2~0.4%였다.
- 원인은 목록 페이지 본문에 있었다. 메타 title은 필터별로 "에스퍼 타입 포켓몬 도감"처럼 만들어지지만, H1은 모든 필터에서 화면에 보이지 않는 `포켓몬 도감` 하나였다. 필터 페이지마다 다른 것은 포켓몬 카드뿐이라 그 페이지의 주제를 설명하는 문장이 없었다.
- Google은 검색 결과의 제목 링크를 정할 때 페이지의 주요 제목과 헤딩 요소를 참고한다([Google 검색 센터: 제목 링크](https://developers.google.com/search/docs/appearance/title-link)).
- 타입 상성 페이지에서 목록으로 가는 링크(`TypeDetailPokemon`)는 있었지만, 목록에서 상성 페이지로 돌아가는 링크는 없었다.

## ✨ 주요 변경사항

### 변경 1: 필터별 제목·소개 생성 — `src/containers/list/modules/listHeading.module.ts` (신규)

`getListHeading(filter)`가 목록 필터에서 제목과 소개를 만든다.

| 필터 | H1 | 소개 |
| --- | --- | --- |
| 타입 1개만 | `에스퍼 타입 포켓몬` | 타입 포켓몬 목록 안내 |
| 세대 1개만 | `2세대 포켓몬 (성도지방)` | 지방·대표 게임·전국도감 번호 범위·종 수 |
| 그 외(필터 없음, 조합 필터, 이름 검색, 폼·진화 필터) | `포켓몬 도감` | 도감 전체 안내 |

`getTypeDetailLink(filter)`는 타입이 정확히 하나 선택됐을 때 그 타입의 상성 페이지 경로를 만든다. 세대·폼 필터가 함께 걸려 있어도 만들고, 타입이 둘이면 대응하는 상성 페이지가 없어 만들지 않는다.

- URL에서 온 타입 값은 `parseTypeSlug`로 검증한다. 알 수 없는 타입이나 세대면 기본 제목으로 돌아간다.
- 세대별 번호 범위는 운영 API(`getPokemonListPaginated`)로 1~9세대를 모두 조회해 표준 전국도감 범위와 일치함을 확인한 값이다.

### 변경 2: 목록 헤더 — `src/containers/list/ListHeader.container.tsx` (신규), `src/views/list/List.view.tsx`

**변경 전**:

```tsx
<h1 className="sr-only">포켓몬 도감</h1>
```

**변경 후**:

```tsx
<ListHeader filter={initialFilter} />
```

기술 도감(`/moves`)과 같은 `PageHeader`로 필터 바 위에 제목과 소개를 표시한다. 필터 없는 `/list`에도 `포켓몬 도감` 제목과 안내 문장이 보이게 된다. 필터를 바꾸면 서버가 새 `initialFilter`로 다시 렌더하므로 제목도 함께 바뀐다.

디자인 시스템 원자인 `PageHeader`는 수정하지 않고 제목·설명만 넘겨 그대로 쓴다.

### 변경 3: 필터 칩 줄에 상성 페이지 링크 — `src/components/filter/FilterBar.component.tsx`, `src/containers/list/ListTypeDetailLink.container.tsx` (신규)

```text
[ 에스퍼 × ]                     에스퍼 약점·상성 보기 →
```

- `FilterBar`(organism)에 선택 prop `appliedFiltersAction`을 추가해, 적용된 필터 칩 줄 오른쪽 끝에 표시한다. 칩 목록은 남은 폭 안에서 가로 스크롤된다. 넘기지 않으면 기존과 같다. `FilterBar`를 쓰는 화면은 도감 목록 하나다.
- 링크는 `ListTypeDetailLink`가 만들어 넘긴다. 같은 줄의 "초기화" 버튼처럼 글자 링크로, 칩과 같은 높이(`h-7`)라 고정된 필터 바가 두꺼워지지 않는다.
- 필터 바는 스크롤해도 화면 위에 고정되므로 목록을 내려 보다가도 상성 페이지로 넘어갈 수 있다.
- Storybook에 `WithAppliedFiltersAction` story를 추가하고 컴포넌트 설명에 prop 용도를 적었다.

## 🔍 검증

- `tsc --noEmit`: `src/` 오류 없음
- ESLint·Prettier: 변경 파일 6개 통과
- `getListHeading` 11개 경우를 직접 실행해 확인: 필터 없음, 타입 1개, 타입 2개, 잘못된 타입, 세대 2, 세대 8, 잘못된 세대, 타입+세대, 타입+메가, 타입+진화 불가, 이름 검색
- `getTypeDetailLink`: 타입 1개(단독·세대 동반·메가 동반)에서만 링크가 만들어지고 타입 2개·잘못된 타입·세대만 선택에서는 만들어지지 않음을 확인
- 개발 서버 HTML: `/list?type=PSYCHIC`에 `/type-effectiveness/psychic` 링크가 렌더되고, `/list?type=FIRE,WATER`·`/list?generation=2`에는 없음
- **확인하지 않은 것**: 실제 검색 성과

## ⚠️ 구현 시 고려한 점

### 검토한 대안

| 방안 | 판단 |
| --- | --- |
| **목록과 상성 페이지 역할 분리 + 목록에 필터별 H1·소개·역링크 (채택)** | 기존 노출을 유지하면서 각 페이지의 주제를 분명히 한다. 프론트만 고치면 된다 |
| 목록 canonical을 타입 상성 페이지로 통합 | 기각. 두 페이지 본문이 달라 canonical 지정이 무시될 수 있고([Google: 중복 URL 통합](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)), 실패하면 목록 노출을 잃는다 |
| 목록 필터 페이지 noindex | 기각. 지금 받고 있는 클릭을 포기하게 된다 |
| 정적 경로 `/list/type/[type]` 신설 | 기각. 리다이렉트·사이트맵 교체 비용이 크고, 메가진화 일람 별도 페이지를 만들지 않은 판단(카니발리제이션·권위 분산)과 같은 이유 |

### 타입 소개에 상성 페이지 문장을 재사용하지 않았다

`TYPE_DETAIL_CONTENT`의 `lead` 문장은 타입 상성 페이지 H1 아래에 이미 쓰인다. 목록에 같은 문장을 넣으면 두 페이지가 더 비슷해져 역할 분리와 반대로 간다. 목록 소개는 "포켓몬 목록"이라는 역할만 말한다.

### 상성 링크를 헤더가 아니라 필터 칩 줄에 둔다

처음에는 링크를 `PageHeader` 설명 아래에 넣으려고 `PageHeader`에 `children`을 추가했다. 그러면 "제목·설명"만 맡는 디자인 시스템 원자의 역할이 바뀌고, 헤더가 길어져 모바일에서 첫 카드가 더 밀린다. 그래서 `PageHeader`는 그대로 두고, 이미 목록 전용인 `FilterBar`의 칩 줄에 자리를 열었다. 필터 바 바로 아래에 별도 줄로 두는 방안은 디자인 시스템을 건드리지 않지만, 고정 영역 밖이라 스크롤하면 사라져 택하지 않았다.

### 세대 정보는 목록 도메인 안에 둔다

`GENERATION_INFO`는 지금 `listHeading.module.ts`만 쓴다. 2단계에서 세대 목록 메타데이터가 지방 이름을 쓰게 되면 그때 전역 `constants/`로 올린다.

## 📌 참고 사항

- **2단계 (이 배포 2주 뒤)**: 세대 목록 title·description에 지방 이름 반영. 같은 페이지의 UI와 메타를 2주 안에 같이 바꾸면 효과를 나눌 수 없어 분리했다.
- **측정**: 타입 목록 18개와 세대 목록 9개를 비교 대상으로 고정하고, 배포 전후 4주 Search Console CTR을 비교한다. 같은 기간의 비대상 페이지를 대조군으로 함께 본다.
- **범위 밖**: 메가진화·거다이맥스·리전폼 필터(`/list?isGigantamax=true` 등)는 이번 작업에 넣지 않았다.
