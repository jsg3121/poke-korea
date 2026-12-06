# 광고 수익·트래픽 확대: 내부 역량 대조 분석

- 분석일: 2026-12-06
- 에이전트: business-analyst (경쟁력·포지셔닝), general-purpose 애드테크 관점(광고 구조 진단), seo-specialist(검색 진단, 분석 전용), 메인 세션 직접 검증(애드센스·GA4 추가 조회)
- 참조: [시장 조사](../market/2026-12-06-revenue-traffic-growth.md)
- 이어지는 문서: [전략](../strategy/2026-12-06-revenue-traffic-growth.md)

> **수치 시점 주의:** 2026-12-06 조회값이다. 현재 상태 판단에는 `/metrics-analysis`로 다시 조회한다. 코드 근거(파일 경로)는 같은 날 `main`(1.66.0) 기준이다.

## 핵심 인사이트 (Top 3)

1. **수익 병목은 광고 단가가 아니라 게재율이다.** 광고 요청은 GA4 PV 수준(월 98만 건)으로 나가고 있지만 **35.7%만 채워진다.** 첫 진입 페이지 광고는 77%까지 채워지는데, 클라이언트 내비게이션으로 도달하는 상세 데스크톱 광고는 8~18%다. 가장 깊게 쓰는 데스크톱 재방문자(1인 45PV)에게서 광고가 가장 안 채워진다.
2. **대체 불가 자산은 "구체 의도 + 고유 URL + 한국어 계산·큐레이션"이다.** 상성 계산기 CTR 6.5%·PV당 참여 52.8초, 퀴즈 CTR 6.6%, 이로치 URL 0.96%, 기술 버전 URL 2.0%. 반면 트래픽은 AI 요약·나무위키로 대체되기 쉬운 이름 단독 도감 조회(상세 기본 URL CTR 0.33%, 이름 단독 검색어 CTR 0.07%)에 쌓여 있다. 포지셔닝은 "한국어 포켓몬 도감"이 아니라 **"한국어로 계산하고 확인하는 도구형 포털"**이 방어 가능하다.
3. **광고 ARPU가 월 약 $0.001/인이라 광고 외 수익이 구조적으로 유리하다.** 광고 레버를 전부 당겨도 +$60~140/월 수준인데, 후원은 월 활성 사용자의 약 0.05%(₩3,000 기준 약 28명)면 현재 광고 수익과 같다(전환율은 가설). 재방문 코어의 광고 기여는 1인 월 약 $0.003이라 광고 제거형 후원의 잠식도 거의 없다.

## 자사 상용 구현 확인

| 항목 | 라우트·위치 | 구현 상태 | 확인 근거 |
| --- | --- | --- | --- |
| 도감 상세(기본·폼·메가·리전·거다이맥스) | `/detail/[pokemonId]` 하위 | 구현됨 | `src/app/detail/[pokemonId]/(form)/page.tsx` — JSON-LD, `generateMetadata`, `revalidate = 31536000`, `shinyMode` 처리 |
| 이로치 URL | `?shinyMode=shiny` | 구현됨(self-canonical, 사이트맵 밖) | `src/modules/generateDetailSeoMetaData.module.ts` |
| 기술 버전별 상세 | `/detail/[id]/moves/version/[versionGroupId]/[method]` | 구현됨 | page.tsx 존재 |
| 기술·특성 상세 | `/moves/[id]`, `/ability/[id]` | 구현됨 | page.tsx 존재 |
| 상성 계산기·타입 상세(GO 섹션 포함) | `/type-effectiveness`, `/type-effectiveness/[type]` | 구현됨 | `GoSectionTracker`, `useGoCalcTracking` |
| 퀴즈 4종 | `/quiz/{ability, pokemon-type, silhouette, type-effectiveness}` | 구현됨 | `src/views/quiz/*` |
| 퀴즈 결과 공유 | — | **부재(A)** | `src/components/quiz/ResultFooter.component.tsx`에 다시 도전·링크만. `navigator.share`·clipboard·Kakao·`ImageResponse` grep 0건. 결과 URL 없음 |
| 챔피언스 | `/champions/[format]` 홈·list·tier·상세·폼·tournaments | 구현됨 | 스키마에 Season, TeamCore, Tournament, EvSpread, MetaStats. 대회 데이터는 Limitless 기반 수집 파이프라인 |
| 성격 | `/nature` | 구현됨 | page.tsx 존재 |
| 홈 일일 콘텐츠 | 홈 | 구현됨 | `getDailyRandomPokemon`, `getDailyQuizPreview` |
| 카드·GO 전용·굿즈·뉴스·이벤트 캘린더 | — | **부재(A)** | `src/app/` 트리·스키마에 없음 |
| 광고 슬롯 | `src/components/adSlot/*` 22개 | 수동 단위만 | `src/hooks/useAdSlotEffect.ts` — 마운트 시 1회 push, `unfilled`면 컨테이너 숨김. 자동광고·앵커·전면 없음 |
| 상세 광고 배치 | `src/views/detail/Detail.view.tsx` | 3슬롯(Stats 뒤·Skills 뒤·하단) | — |
| 모바일 광고 규격 | `src/constants/adSense.ts` | 인콘텐츠 대부분 320×100 고정 | 반응형은 상세 하단 모바일 하나, `data-full-width-responsive` 없음 |
| 광고 없는 페이지 | `/nature`, 퀴즈 진행 화면, `/privacy` | — | PV 비중 작음 |
| PWA | `src/app/manifest.ts` | 부분 구현 | `display: 'browser'`, 서비스워커 없음 → 설치·푸시 불가 |
| 로컬 저장(즐겨찾기·최근 본·파티) | — | **부재(A)** | sessionStorage 스크롤 위치 1건뿐 |
| 측정 이벤트 | `trackEvent` 호출부 | 6종 | `use_type_calc`, `use_name_search`, `go_calc_run`, `go_section_view`, `go_section_link_click`, `stats_tab_status` |
| 후원·제휴·결제 | — | **부재(A)** | 관련 코드 없음 |
| `ads.txt` | `https://poke-korea.com/ads.txt` | 정상 | 200 응답, `google.com, pub-6481622724376761, DIRECT` |
| `public/lltms.txt` | `https://poke-korea.com/lltms.txt` | **오류** | 파일명이 `llms.txt` 오타, 사이트명 "포켓몬 코리아(Pokemon Korea)", URL `https://pokemon-korea.com`으로 잘못 표기된 채 공개 서빙 |
| robots | `src/app/robots.ts` | 적절 | 학습용 AI 크롤러 차단, 검색용 AI 크롤러 허용 |

## 광고 구조 진단

### 게재율·가시성 (애드센스 2026-11)

| 지표 | 값 |
| --- | --- |
| 광고 요청 | 979,805 |
| 일치 요청 | 349,507 |
| **게재율(커버리지)** | **35.7%** |
| 노출 | 250,427 (GA4 `ad_impression` 243,428과 일치) |
| 애드센스 PV | 111,110 (GA4 세션 111,151과 거의 같음 → 문서 로드 단위로 집계되는 것으로 보임) |
| **Active View 가시성** | **47%** |
| 클릭당 단가 | 약 $0.061 |

| 플랫폼 | 요청 | 게재율 |
| --- | --- | --- |
| 데스크톱 | 511,109 | **26%** |
| 모바일 | 437,500 | 47% |
| 태블릿 | 31,195 | 37% |

| 광고 단위 | 요청 | 게재율 | 가시성 |
| --- | --- | --- | --- |
| 포켓몬 상세 하단 인아티클 - 데스크톱 | 114,329 | 18% | 31% |
| 포켓몬 상세 페이지 상단 - 모바일 | 103,298 | 42% | 34% |
| 포켓몬 상세 페이지 중단 - 데스크톱 | 98,082 | **8%** | 31% |
| 포켓몬 상세 페이지 중단 - 모바일 | 96,855 | 40% | 21% |
| 재활용 필요 광고 | 81,434 | **9%** | 26% |
| 모바일 상세 페이지 광고 하단 배너 | 78,902 | 53% | **16%** |
| PC 상성 계산기 상단 인아티클 | 14,235 | **77%** | 79% |
| PC 리스트 상단 인피드 | 14,059 | 64% | 70% |

**해석**

- 애드테크 관점 에이전트는 처음에 "클라이언트 내비게이션에서 광고 요청 자체가 안 나간다"고 추정했다. 요청 수가 GA4 PV 수준이므로 **이 가설은 기각**됐다.
- Next.js 15.5 `layout-router`는 세그먼트 키에서 search params를 빼고 동적 파라미터는 포함한다. 따라서 `/detail/1 → /detail/2`는 리마운트되어 push가 일어나고, `?shinyMode`·필터 `router.replace`는 리마운트가 없다(광고 요청 없음, GA4 PV만 증가).
- 첫 진입 단위는 잘 채워지고 내비게이션으로 도달하는 상세 데스크톱 단위는 거의 비어 있다. 원인 후보는 진단이 필요하다.
  - (a) 리마운트 후 `<ins>` 상태 처리
  - (b) push 시점 컨테이너 폭 0·숨김
  - (c) 짧은 간격 연속 요청의 빈도 제한
  - (d) 데스크톱 고정 규격 수요 부족
  - (e) 하단 위치로 인한 가시성 부족
- 같은 증상(App Router + `next/link`에서 광고 미게재)이 보고된 사례가 있으나 수치 없는 일화다. [HackerNoon](https://hackernoon.com/how-a-small-nextjs-routing-change-boosted-my-google-adsense-revenue)
- 애드블록은 주원인이 아니다. 한국 보급률이 낮고(eMarketer 2018, 15% 미만), 애드블록은 GA4도 함께 막는 경우가 많다.

### PV 부풀림 (GA4 28일)

쿼리스트링(`shinyMode` 제외)이 붙은 목록형 라우트 PV: `/list` 83,279 · `/moves` 22,869 · `/champions/*` 4,573 · `/ability` 2,443 = **113,164 (전체 783K의 14.5%)**. 실제 콘텐츠 PV는 약 670K. `/detail/*`는 부풀림이 거의 없다(348).

## 검색 진단 (Search Console 2026-11-02~12-03)

| 구분 | 노출 | 클릭 | CTR |
| --- | --- | --- | --- |
| `/detail/*` 전체(URL 12,412개) | 1,668,667 | 9,872 | 0.59% |
| 기본 `/detail/{번호}` 단독 | 1,093,036 | 3,575 | **0.33%** |
| `?shinyMode=shiny` | 442,927 | 4,259 | 0.96% |
| `/detail/*/moves/version/N`(3,798 URL) | 96,548 | 1,937 | 2.01% |
| 이름 단독 검색어(453개) | 520,308 | 365 | **0.07%** |
| `/type-effectiveness` | 100,945 | 6,560 | 6.50% |
| `/type-effectiveness/*` | 47,174 | 72 | 0.15% |
| `/champions/*` | 93,114 | 404 | 0.43% |

- 순위별 CTR: 1위 7.1% · 3위 3.8% · 4위 1.3% · 5위 0.41% · 6~8위 0.18~0.34%. 순위 5~9 노출이 855K(전체의 38%)로 곡선의 가파른 구간에 걸려 있다.
- 주제 검색어: 약점 70K/0.75% · 진화 23.5K/0.39% · 종족값 12K/0.52% · 메가 59K/1.02% · 이로치 122K/2.46%.
- 코드: 홀수 번호 title은 `No. {번호} {이름}`만 있고, 짝수 번호는 "약점·종족값(·진화)" 실험 중(#293). description에 "약점"이 없고, 약점 섹션은 기술·특성 뒤에 있다.
- 원인 가설(검색 결과 화면 미확인): ① 이름 단독 검색은 지식패널·이미지팩·나무위키가 상단 점유 ② title이 검색 의도(약점·종족값)를 보여주지 못함 ③ 순위 개선이 선결. 이로치 URL은 self-canonical이고 CTR이 높으므로 정규화 문제로 보지 않는다.

## 재방문 코어

| 구분 | 사용자 | 세션 | PV | 평균 세션 |
| --- | --- | --- | --- | --- |
| 신규 | 46,721 | 47,283 | 246K | 234초 |
| 재방문 | 13,587 | 51,062 | 532K | 811초 |
| 재방문 모바일 | 7,467 | 23,374 | 256K | — |
| 재방문 데스크톱 | 5,654 | 25,920 | 256K | — |

- 재방문 PV 구성: `/detail/*` 64.6% · `/list` 13.3% · `/moves` 4.8% · `/moves/*` 4.6% · 상성 3.5% · 챔피언스 3.2% · 홈 2.6%. 신규와 구성이 거의 같다(신규 detail 61.7%, list 15.7%, 퀴즈 3.0%).
- **코어는 도감 상세를 반복 조회하는 층**이며 챔피언스 전용층이 아니다. 데스크톱 재방문자 1인 4.6세션·45PV로 가장 깊다.
- 대전 팀빌딩·도감 수집·퀴즈 반복 중 무엇이 주 용도인지 가를 이벤트는 현재 없다.

## SWOT

| | 긍정적 | 부정적 |
| --- | --- | --- |
| 내부 | **S**: 한국어 도구(계산기 CTR 6.5%), 자체 백엔드와 챔피언스 수집 파이프라인, 롱테일 URL 구조(기술 버전 2.0%), 재방문 코어 13.6K명(811초), ISR로 낮은 운영비 | **W**: 게재율 35.7%(데스크톱 26%), 가시성 47%, 이름 단독 CTR 0.07%, 모바일 320×100 고정, 측정 이벤트 6종, 공유·결제·제휴 부재, 1인 운영 |
| 외부 | **O**: 카드 수요 5.01배, GO 1.16배, 10세대(2027), Worlds 2027-08, 후원 모델 선례(Limitless·Serebii) | **T**: AI 요약·브리핑, 검색 의존, 프리미엄 네트워크 진입 장벽, IP 리스크 |

## 경쟁력 평가

| 항목 | 점수 (1~5) | 근거 |
| --- | --- | --- |
| 한국어 도구 차별성 | 4 | 계산기 CTR 6.5%·참여 52.8초, 퀴즈 6.6%. 단 한국어 경쟁 도구 존재 |
| 데이터 자산 | 4 | 버전그룹별 기술, 챔피언스 시즌·대회·팀코어. 카드·GO·굿즈 없음 |
| 롱테일 URL 구조 | 4 | 기술 버전 3,798 URL CTR 2.0%, 이로치 0.96% |
| 검색 가시성 대비 클릭 전환 | 2 | 평균 순위 6.3, CTR 1.22%, 이름 단독 0.07% |
| 광고 수익화 효율 | 1 | 게재율 35.7%, 가시성 47%, 실효 RPM 약 $0.07 |
| 재방문·리텐션 | 3 | 코어가 PV 2/3, 811초. 재방문 유도 장치 없음 |
| 유입 다각화 | 2 | 자연검색이 Direct의 4.7배, 소셜 0 |
| 운영 지속성(1인) | 2 | 슬롯 22개 수동 관리, 이벤트 계측 얇음 |
| 비광고 수익 준비도 | 1 | 후원·제휴·결제 0 |

## 포지셔닝 분석

### JTBD 관점 대체 가능성

| 자산 | 사용자 Job | AI 요약 대체 | 나무위키 대체 | 판단 |
| --- | --- | --- | --- | --- |
| 상성 계산기 | 내 파티·상대 조합의 약점을 지금 계산 | 낮음 | 불가 | 가장 강한 방어 자산 |
| 퀴즈 | 재미·자랑 | 낮음 | 불가 | 공유 장치가 없어 사회적 Job 미충족 |
| 이로치 URL | 이로치 색 확인 | 중간 | 일부 | CTR 높음, 내부 링크 여지 |
| 기술 버전 URL | 버전별 습득 기술 | 중간 | 표로 가능 | URL 구조가 의도와 맞음 |
| 챔피언스 메타 | 이번 시즌 뭐 쓰지 | 낮음 | 느림 | 노출 93K·CTR 0.43%로 미활용 |
| 도감 이름 상세 | 이 포켓몬 정보 | 높음 | 높음 | PV 최대지만 방어력 낮음 |

### 차별화 요소

- 한국어 계산·큐레이션 도구와 의도형 고유 URL 구조
- 자체 백엔드 데이터와 챔피언스 대회 수집 파이프라인

### 취약점

- 트래픽이 방어력 낮은 이름 단독 도감에 집중
- 가장 가치 있는 사용자층(데스크톱 재방문)에서 광고 게재율이 가장 낮음
- 광고 외 수익 경로 0

## MI 후보 풀 대 내부 역량

갭 유형: A = 부재, B = 구현됐으나 성과 낮음.

| 후보 | 분류 | 갭 | 근거·필요 조건 |
| --- | --- | --- | --- |
| A1 광고 밀도·게재율 | 할 수 있다 | B | 슬롯 패턴 존재. 게재율 진단 선행 |
| A2 네트워크 다변화 | 어렵다 | A | Tier-1 요건 미달 다수 |
| A3 모바일 RPM | 필요 | B | 300×250·반응형 전환, 앵커는 하단 탭바(`fixed bottom-0 h-16`)와 겹침 주의 |
| B1 카드 | 어렵다 | A | 데이터·스키마·라우트 전무 [법무 확인 필요] |
| B2 GO | 필요 | A/B | 타입 기반 GO 계산은 있음, 레이드·CP 데이터 없음 |
| B4 10세대 대응 | 필요 | A | 발표 직후 데이터 입력 절차 없음, ISR 1년과 재검증 설계 필요 |
| B5 이로치 심화 | 할 수 있다 | B | 내부 링크 강화 |
| B6 이름 단독 CTR | 할 수 있다 | B | #293 종료 후 title·description·상단 요약 |
| B8 챔피언스 | 할 수 있다 | B | #304와 연계 |
| B10 SNS·커뮤니티 | 필요 | A | 퀴즈 결과 공유가 첫 단계 |
| B11 AI 인용 | 할 수 있다 | B | `lltms.txt` 정정 |
| C1 제휴 | 필요 | A | 전환 맥락(카드·굿즈 페이지) 부족 [법무 확인 필요] |
| C2 후원 | 할 수 있다 | A | 외부 후원 플랫폼이면 코드 부담 작음 [법무 확인 필요] |
| C3 PWA | 필요 | B | `display: browser`, 서비스워커 없음 |
| C4 B2B API / C6 굿즈 | 어렵다 | A | 수요 근거 없음, IP 위험 |

## 수익 레버 정량 비교 (월, USD, 2026-11 규모)

| 축 | 증분 범위 | 통제 가능성 | 계산 근거·가정 |
| --- | --- | --- | --- |
| 광고 게재율 복구 | +$30 ~ +$90 | 높음 | 게재율 35.7%→55%면 노출 약 1.5배(+$30), 상세 데스크톱이 계산기 수준(70%대)에 근접하면 +$60~90. RPM 희석 미반영 |
| 모바일 포맷 | +$9~23 | 높음 | 모바일 수익 약 $28 × 30~80%(업계 경험치 가정) |
| 오버레이(앵커·사이드레일) | +$5~13 | 높음 | Google 사례 +6%~+51%, 반대 연구 존재 |
| 계산기 고가 규격 | +$3~10 | 높음 | 계산기 PV 약 28K × 1개 × $0.4~0.8 |
| SEO 트래픽 | +$6.5~22 | 중간 | 클릭 +3.0~5.2K(+11~19%) × 현재 효율 |
| 이벤트 트래픽 | +$0~37 | 낮음 | 2026-06→07 +62% 사례 외삽, 인과 미확인 |
| 후원 | +$30~262 | 중간 | 재방문 13,587명 × 0.1~1% × ₩3,000 × 0.9 ÷ ₩1,400. 전환율 근거 없음 |
| 제휴 | +$13~100 | 낮음 | 카드 콘텐츠 유무에 따라 큰 차이 |

**해석:** 현재 규모에서는 광고 게재율 복구와 후원이 가장 크다. 트래픽 증가의 가치는 광고 효율·광고 외 수익과의 곱셈 효과에 있으므로 두 축을 먼저 키운다.

## 전략 판단을 위한 미결 질문

1. 상세 데스크톱 게재율이 낮은 원인은 코드(마운트·push 시점)인가, 수요·빈도 제한인가? 직접 진입 대 내비게이션 비교 진단이 필요하다.
2. 후원 전환율의 현실적 범위는? 한국 무료 도구의 공개 벤치마크가 없어 실험이 필요하다.
3. 카카오 애드핏이 AdSense와 병행 가능한지, RPM은 어떤지.
4. 앵커·오버레이가 코어(811초 세션)의 체류·재방문에 어떤 영향을 주는가.
5. 카드 데이터 소스와 IP 조건. [법무 확인 필요]
6. 10세대 발표 후 며칠 안에 데이터를 반영할 수 있는가(백엔드 수집 속도, ISR 재검증).
7. 이름 단독 CTR 0.07%는 SERP 구조 탓인가 title 탓인가 — #293 결과가 단서.

## SP 인풋 포인트

1. 포지셔닝은 "한국어로 계산하고 확인하는 도구형 포털". 상세 상단에 약점·종족값 요약을 두고 의도형 URL(이로치·기술 버전) 쪽으로 노출을 옮긴다.
2. 레버 1은 "요청 누락 복구"가 아니라 **"후속 요청 게재율·가시성 복구"**로 정의한다. 진단 없이 수정하지 않는다.
3. 광고 외 경로(후원)를 4주 실험으로 검증한다. 광고 제거 혜택은 결과를 보고 결정한다.
4. 카드·GO·굿즈는 1인 운영 한계를 넘으므로 소형 실험이나 재평가로 분리한다.
5. 측정 확충(이벤트·재방문 구분)이 모든 판정의 전제다.
6. #293 실험이 약 2026-12-28에 끝나므로 그 전에 상세 title·description을 바꾸지 않는다.

## 참고 자료

- AdSense: [페이지뷰 정의](https://support.google.com/adsense/answer/191124), [게재위치 정책](https://support.google.com/adsense/answer/1346295), [자동광고 포맷](https://support.google.com/adsense/answer/9261805), [광고 크기 가이드](https://support.google.com/adsense/answer/6002621), [반응형 광고](https://support.google.com/adsense/answer/9183460), [광고 밸런스 폐지](https://support.google.com/adsense/answer/9834657), [오퍼월](https://support.google.com/adsense/answer/13866332)
- GPT·측정: [GPT React 가이드](https://developers.google.com/publisher-tag/samples/integrations/react), [GA4 SPA 측정](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications), [GA4 향상된 측정](https://support.google.com/analytics/answer/9216061), [Next.js 내비게이션](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
- 광고 표준: [Better Ads 모바일](https://support.google.com/webtools/answer/7073774), [침해적 전면 광고](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials), [미성년 광고 타기팅 제한](https://blog.google/technology/families/giving-kids-and-teens-safer-experience-online/)
- 검색: [title link](https://developers.google.com/search/docs/appearance/title-link), [snippet](https://developers.google.com/search/docs/appearance/snippet), [AI features](https://developers.google.com/search/docs/appearance/ai-features), [scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content), [네이버 서치어드바이저](https://searchadvisor.naver.com/guide)
- 애드블록: [eMarketer 2018](https://www.emarketer.com/chart/220511/ad-blocking-user-penetration-select-countries-feb-2018-of-internet-users)
