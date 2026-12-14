---
slug: type-go-ssr
title: '타입 상성 페이지의 포켓몬고 탭 내용을 서버 HTML에서 제외'
description: '11월 29일 이후 타입 상성 페이지의 검색 노출과 순위가 떨어졌다. 숨겨진 포켓몬고 탭 내용이 페이지 주제를 흐렸다고 보고, 탭을 처음 열 때만 그리도록 바꿨다.'
authors: [jsg3121, claude]
tags: [seo, bug-fix]
---

# 타입 상성 페이지의 포켓몬고 탭 내용을 서버 HTML에서 제외

> **작업 날짜**: 2026-12-14
> **브랜치**: `feature/1.67.2-type-go-ssr`
> **관련 이슈**: #314

## 📋 작업 개요

**작업 유형**: SEO · 버그 수정 (패치)
**담당**: jsg3121, Claude

## 🎯 작업 목표

타입 상성 허브(`/type-effectiveness`)와 타입별 상세 18개 페이지(`/type-effectiveness/[type]`)가 다시 본가 "타입 약점·상성" 주제로 평가받게 하는 것이 목표다. 이를 위해 기본 화면에 보이지 않는 포켓몬고 탭 내용을 서버 HTML에서 뺀다.

<!-- truncate -->

## 📉 왜 필요했나

11월 29일에 1.64.0(#287)에서 허브와 타입별 상세에 포켓몬고 배율 탭을 추가했다. 다음 날부터 타입 상성 페이지의 Google 검색 노출과 순위가 떨어졌다. 같은 기간 사이트 전체 노출은 거의 변하지 않았다.

| 항목 (Search Console, 일평균) | 11/16 ~ 11/29 | 11/30 ~ 12/11 |
| ----------------------------- | ------------- | ------------- |
| 타입별 상세 18개 노출         | 1,433         | 534           |
| 타입별 상세 평균 순위         | 8~9위         | 12~18위       |
| 허브 노출                     | 3,100         | 2,282         |
| 사이트 전체 노출              | 60,105        | 59,988        |
| 포켓몬고 검색어 클릭          | 0.4           | 0.5           |

진단 결과는 다음과 같다.

- **색인 문제는 아니었다.** URL 검사 결과 6개 URL 모두 색인돼 있고, Google이 고른 canonical도 각 페이지 자기 자신이었다.
- **숨긴 탭 내용도 색인된다.** 기존 구현은 "숨긴 패널도 서버 HTML에 남겨야 GO 내용이 색인된다"는 판단으로 GO 패널을 `hidden`으로 서버에 렌더링했다. Google은 탭 안의 내용도 HTML에 있으면 색인하고, 보이는 텍스트와 같은 가중치를 준다([Google 모바일 우선 색인 권장사항](https://developers.google.com/search/mobile-sites/faq)).
- **포켓몬고 텍스트가 페이지의 상당 부분을 차지했다.** 운영 HTML에서 포켓몬고 텍스트 비중은 허브 57%, 불꽃 타입 상세 33%, 에스퍼 타입 상세 38%였다.
- **배율이 섞여 있었다.** 한 페이지에 본가 배율(약점 2배·4배)과 포켓몬고 배율(1.6배·2.56배)이 함께 있었다.
- **포켓몬고 유입은 늘지 않았다.** 포켓몬고 검색어 클릭은 하루 1회 미만으로 그대로였고, 본가 검색어 클릭은 하루 160회에서 129회로 줄었다.

두 변경(#287 포켓몬고 탭, #289 도감 목록 타입별 제목)이 같은 날 배포돼 원인을 하나로 단정할 수는 없다. 다만 포켓몬고 탭 쪽이 가장 유력하다고 보고 이 부분부터 되돌린다. 진단 수치와 근거는 #314에 있다.

## ✨ 주요 변경사항

### 포켓몬고 패널 내용을 탭을 처음 열 때부터 렌더링

`GameModeTabs`는 사용자가 포켓몬고 탭을 처음 열기 전까지 GO 패널 안을 비워 둔다. 서버 렌더링 시점의 탭은 항상 본가이므로, 서버 HTML에는 본가 내용만 남는다. 한 번 연 뒤에는 계속 마운트해 둔다. 그래서 탭을 오가도 패널 상태와 GA4 노출 이벤트(`go_section_view`)가 초기화되지 않는다.

**변경 전**:

```tsx
{/* 숨긴 패널도 서버 HTML에 남겨 두어야 검색엔진이 GO 내용을 색인한다 */}
<div hidden={mode !== 'main'}>
  {mainSeries}
  ...
</div>
<div ref={goPanelRef} role="region" aria-label="포켓몬고 배율" hidden={mode !== 'go'}>
  {go}
</div>
```

**변경 후**:

```tsx
const [hasOpenedGo, setHasOpenedGo] = useState(false)

if (mode === 'go' && !hasOpenedGo) {
  setHasOpenedGo(true)
}
...
<div ref={goPanelRef} role="region" aria-label="포켓몬고 배율" hidden={mode !== 'go'}>
  {hasOpenedGo && go}
</div>
```

- 패널을 감싸는 `div`(ref, `hidden`, `role="region"`)는 그대로 둔다. 안내 버튼으로 포켓몬고 탭을 열 때의 스크롤·포커스 이동은 이전과 같다
- GO 탭을 열었는지는 렌더 중에 `mode`로 판단한다([이전 렌더 정보 저장](https://react.dev/reference/react/useState#storing-information-from-previous-renders)). 어디서 `setMode('go')`를 불러도 GO 패널이 비지 않는다. 렌더 중 setState는 커밋 전에 처리되어 렌더가 추가되지 않는다
- 적용 범위는 `GameModeTabs`를 쓰는 허브와 타입별 상세 18개 페이지다
- 구조 결정 문서(`.claude/decisions/architecture.md`)의 "탭에 숨기는 콘텐츠도 서버 HTML에 렌더한다" 원칙에 예외를 추가했다. 페이지 주제와 다른 보조 콘텐츠는 서버 HTML에서 빼고, 탭을 처음 열 때 렌더한다

### GO 계산 이벤트의 탭 전환 판정 유지

허브의 GO 계산 결과(`GoTypeCalculatorResult`)는 `useGoCalcTracking`으로 `go_calc_run` 이벤트를 보낸다. 이 이벤트의 `trigger` 값은 두 가지다. 타입을 골라서 계산했으면 `select`, 포켓몬고 탭으로 바꾸면서 계산했으면 `mode_switch`다.

GO 패널을 지연 마운트하면서 이 판정에 두 가지 문제가 생겼다.

1. **이전 탭 초기값**: 훅은 "이전 탭"을 마운트 시점의 `mode`로 초기화했다. 변경 전에는 GO 패널이 처음부터 본가 상태로 마운트돼 있어 전환이 감지됐다. 이제는 GO 패널이 `mode`가 `go`가 되는 렌더에서 처음 마운트되므로, 이전 탭도 `go`로 시작해 첫 전환이 `select`로 기록됐다.
2. **StrictMode effect 재실행**: 초기값을 본가로 바꿔도 effect 안에서 ref를 갱신하는 구조가 남아 있었다. StrictMode는 개발 모드에서 마운트 직후 effect를 "실행 → 정리 → 재실행" 순서로 돌린다. 이때 첫 실행이 이전 탭을 `go`로 바꿔 두면, 재실행은 이미 GO였던 것으로 보고 다시 `select`를 기록했다.

같은 타입 조합은 한 번만 보내므로, 틀린 값이 한 번 기록되면 뒤에서 바로잡히지 않는다.

React 문서는 effect가 다시 실행돼도 같은 결과를 내도록 쓰라고 권한다([StrictMode](https://react.dev/reference/react/StrictMode#fixing-bugs-found-by-re-running-effects-in-development)). 그래서 직전 탭·조합 비교를 effect에서 렌더 단계 state로 옮겼다([이전 렌더 정보 저장](https://react.dev/reference/react/useState#storing-information-from-previous-renders)). effect는 이미 계산된 `trigger`를 읽어 타이머만 건다. 두 번 실행돼도 결과가 같다.

**변경 전**:

```ts
const prevModeRef = useRef<GameMode>(mode)

useEffect(() => {
  const switchedToGo = prevModeRef.current !== 'go' && mode === 'go'
  prevModeRef.current = mode
  ...
  const trigger = switchedToGo ? 'mode_switch' : 'select'
```

**변경 후**:

```ts
const types = toTypesParam(selectTypeList)
const [prev, setPrev] = useState<{ mode: GameMode; types: string }>({
  mode: 'main',
  types,
})
const [trigger, setTrigger] = useState<GoCalcTrigger>('select')

if (prev.mode !== mode || prev.types !== types) {
  setPrev({ mode, types })
  setTrigger(prev.mode !== 'go' && mode === 'go' ? 'mode_switch' : 'select')
}

useEffect(() => {
  ...
}, [types, mode, trigger])
```

- 직전 탭은 본가로 시작한다. GO 패널은 본가에서 전환할 때만 처음 마운트되고, `GameModeProvider`의 초기 탭도 본가로 고정돼 있다
- 타입 조합이 바뀌면 `select`, 본가에서 GO로 바뀌면 `mode_switch`다. 변경 전과 판정 기준은 같다
- effect 의존성은 배열 대신 조합 문자열(`types`)을 쓴다. 내용이 같은 배열이 새로 만들어져도 다시 실행되지 않는다

### GO 결과 안내를 처음 열 때도 읽히게 함

허브 GO 계산 결과의 화면 낭독기 안내(`<p aria-live="polite">`)도 GO 패널과 함께 처음 마운트된다. 이미 문구를 담은 채 새로 삽입된 라이브 리전은 대부분의 화면 낭독기가 읽지 않는다([MDN Live regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)). 그래서 본가에서 타입을 고른 뒤 GO 탭을 처음 열면 "포켓몬고 상성 결과가 표시되었습니다"가 들리지 않았다. 라이브 리전을 빈 상태로 마운트한 뒤, 다음 작업(task)에서 문구를 채우도록 바꿨다.

effect에서 바로 채우면 안 된다. React 18은 클릭 같은 사용자 입력으로 생긴 업데이트의 `useEffect`를 같은 작업 안에서 바로 실행한다([React 18 업그레이드 가이드](https://react.dev/blog/2022/03/08/react-18-upgrade-guide#other-breaking-changes)). 탭 클릭으로 패널이 마운트되면 삽입과 문구 채우기가 한 작업에서 끝나, 화면 낭독기에는 처음부터 문구가 있던 것으로 보인다. 그래서 `setTimeout`으로 다음 작업까지 미룬다.

```tsx
const [isLiveRegionReady, setIsLiveRegionReady] = useState(false)
useEffect(() => {
  const timer = setTimeout(() => setIsLiveRegionReady(true))
  return () => clearTimeout(timer)
}, [])
...
<p aria-live="polite" className="sr-only">
  {isLiveRegionReady && hasSelection && mode === 'go' ? `… 결과가 표시되었습니다` : ''}
</p>
```

### 결과 제목 스크롤 함수의 주석 정리

`moveToResultTitle`(`resultTitle.util.ts`)의 주석은 "본가·GO 결과가 모두 DOM에 있다"고 적고 있었다. 이제 GO 결과는 탭을 연 뒤에만 DOM에 있으므로 주석만 고쳤다. 보이는 쪽을 고르는 동작은 같다.

## 🔍 검증

- `eslint`, `prettier --check`, `tsc --noEmit`를 통과했다
- **서버 HTML 비교** (개발 서버, `<script>` 제외 텍스트)

  | 페이지 | 숨긴 텍스트 (운영, 변경 전) | 숨긴 텍스트 (로컬, 변경 후) | `1.6배` (운영 → 로컬) |
  | --- | --- | --- | --- |
  | `/type-effectiveness` | 2,475자 | 0자 | 108 → 0 |
  | `/type-effectiveness/fire` | 1,072자 | 0자 | 7 → 0 |
  | `/type-effectiveness/psychic` | 1,276자 | 0자 | 6 → 0 |

  - 본가 영역의 보이는 텍스트와 h2 구성은 그대로였다

- **E2E** (Playwright, 개발 서버, StrictMode 켜짐, mobile·desktop)

  | 흐름 | 결과 |
  | --- | --- |
  | 서버 HTML에는 포켓몬고 배율 내용이 없다 (허브·불꽃 상세) | 통과. 지연 마운트 전 코드에서는 4개 모두 실패하는 것을 확인했다 |
  | 포켓몬고 탭을 누르면 포켓몬고 배율 영역이 보인다 (허브·불꽃 상세) | 통과 |
  | 본가로 돌아갔다가 다시 포켓몬고를 누르면 내용이 그대로 보인다 (허브·불꽃 상세) | 통과 |
  | 안내의 포켓몬고 탭 버튼을 누르면 포켓몬고 영역으로 포커스가 옮겨진다 (허브·불꽃 상세) | 통과 |
  | 본가에서 타입을 고른 뒤 포켓몬고 탭을 처음 열면 `mode_switch`로 한 번 보낸다 (허브) | 통과. 렌더 단계 판정으로 바꾸기 전 코드(초기값만 본가로 고정)에서는 2개 모두 `select`를 받아 실패하는 것을 확인했다 |
  | 포켓몬고 탭에서 타입을 바꾸면 `select`로 보낸다 (허브) | 통과 |
  | 본가로 돌아갔다가 같은 조합으로 다시 열면 다시 보내지 않는다 (허브) | 통과 |
  | 포켓몬고 탭을 처음 열면 결과 안내가 빈 상태로 삽입된 뒤 채워진다 (허브) | 통과. effect에서 바로 채우던 코드에서는 2개 모두 문구가 담긴 채 삽입되어 실패하는 것을 확인했다 |

  - 라이브 리전은 `MutationObserver`로 삽입 직후(마이크로태스크)의 문구를 기록해 확인했다
  - 이벤트는 `window.gtag`를 기록용 함수로 바꿔 확인했다. 개발 모드에는 gtag가 없어 실제로는 전송되지 않는다

- 확인하지 못한 것: Google이 실제로 렌더링한 결과. 운영 배포 후 URL 검사로 확인한다

## ⚠️ 구현 시 고려한 점

| 대안 | 판단 |
| --- | --- |
| 포켓몬고 내용 서버 노출 제외 (채택) | 수정이 컴포넌트 하나로 끝나고, 사용자 화면은 바뀌지 않는다 |
| 포켓몬고 상성표를 별도 페이지 1개로 분리 | 포켓몬고 수요를 따로 노릴 수 있지만 새 페이지 기획이 필요하다. 회복을 확인한 뒤 따로 검토한다 |
| 타입별 포켓몬고 페이지 18개로 분리 | 템플릿을 복제한 대량 페이지라 [대량 생산 콘텐츠 정책](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content) 위험이 있어 기각했다 |
| #287 전체 되돌리기 | 채택안으로 같은 효과를 기대할 수 있어 기각했다 |
| GO 탭 열림을 `useEffect`로 감지해 표시 | 커밋 뒤 렌더가 한 번 더 일어난다. 렌더 중에 판단하는 방식을 택했다 |
| GO 탭 열림을 탭 변경 핸들러에서만 표시 | Context의 `setMode('go')`를 직접 부르는 곳이 생기면 GO 패널이 빈 채로 보인다. 렌더 중 판단으로 바꿨다 |
| `go_calc_run`: 이전 탭 ref 초기값만 본가로 고정 | 운영 빌드에서는 맞게 동작하지만 StrictMode effect 재실행에서 `select`가 나왔다. effect가 다시 실행돼도 같은 결과를 내도록 렌더 단계 판정으로 바꿨다 |
| GO 결과 안내 라이브 리전을 항상 마운트되는 위치로 이동 | 지연 없이 확실하지만, 공용 탭 컴포넌트 밖으로 GO 전용 상태를 끌어올려야 해 변경 범위가 커진다 |
| GO 결과 안내를 그대로 둠 | GO 탭을 처음 열 때 안내가 들리지 않는 문제가 남아 기각했다 |
| GO 결과 안내를 effect에서 바로 채움 | 클릭으로 마운트될 때 effect가 같은 작업에서 실행되어 삽입과 구분되지 않았다. 다음 작업으로 미뤘다 |

## 📌 후속 관찰 대상

- 타입별 상세의 GO 패널(`TypeDetailGo`)은 서버 컴포넌트라, `go` prop으로 넘길 때 렌더 결과 전체가 RSC 페이로드(`<script>` 안의 데이터)에 직렬화된다. 허브의 GO 패널은 클라이언트 컴포넌트라 해당하지 않는다. 색인 대상은 렌더링된 화면 텍스트라 이번 목적과는 관계없다. 페이로드 크기를 줄이려면 GO 패널을 클라이언트에서 불러오도록 바꾸는 별도 작업이 필요하다
- 이미 있던 문제로, 이번 변경에서는 다루지 않았다
  - 허브 JSON-LD ItemList의 `numberOfItems`(18)가 실제 항목 수(12)와 다르다
  - GO 패널은 `focus:outline-none`이라 포커스를 옮겨도 표시가 없다
- 효과는 #314의 판정 기준으로 확인한다. 측정 기간은 배포 후 4주이고, Search Console 확정 지연 3일을 더한다. 대조군은 `/ability/:x`·`/moves/:x`이고, 허브 클릭이 하루 150회 아래로 떨어지면 롤백한다
- 도감 목록(`/list?type=`)이 "땅타입 약점"·"고스트 약점" 검색어로 노출되는 현상은 #286 측정이 끝날 때까지 손대지 않는다. 대신 이번 변경 후 상성 페이지로 노출이 돌아오는지 함께 본다
