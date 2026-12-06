# 광고 수익·트래픽 확대를 위한 외부 기회 조사

- 조사일: 2026-12-06
- 에이전트: market-intelligence (외부 시장·경쟁사), general-purpose 그로스·운영 관점(채널·바이럴·운영 캘린더)
- 이어지는 문서: [경쟁력 분석](../business/2026-12-06-revenue-traffic-growth.md) → [전략](../strategy/2026-12-06-revenue-traffic-growth.md)

> **수치 시점 주의:** 아래 자사 수치는 2026-12-06에 GA4·Search Console·애드센스·네이버 데이터랩 API로 조회한 **시점 기록**이다. 현재 상태를 판단할 때는 `/metrics-analysis`로 다시 조회한다. 외부 수치는 출처 링크의 신뢰도를 그대로 따른다. 법적 리스크는 후보에서 빼지 않고 **[법무 확인 필요]**로만 표시했다(사용자가 최종 계획에서 판단).

## 조회 기준 자사 지표 (2026-12-06)

| 지표 | 값 | 기간·소스 |
| --- | --- | --- |
| 월 활성 사용자 | 2025-12 7,839 → 2026-07 58,528 → 2026-10 42,642 → 2026-11 56,957 | GA4 월별 |
| 월 PV | 2026-11 822,397 (필터 URL 변경 PV 약 14.5% 포함) | GA4 |
| 애드센스 수익 | 2026-11 $58.95, 최근 12개월 약 $309 | 애드센스 |
| 페이지 RPM | 애드센스 표시 $0.53 / GA4 PV 환산 약 $0.07 | 2026-11 |
| 유입(28일 세션) | Google 40,581 · Naver 35,253 · Direct 16,262 · Bing 5,281 · ChatGPT 240 · 소셜 사실상 0 | GA4 2026-11-08~12-05 |
| Google 검색 | 클릭 27,766 / 노출 2.27M / CTR 1.22% / 평균 순위 약 6.3 | Search Console 2026-11-02~12-03 |

### 네이버 시장 수요 (데이터랩, 2025-12~2026-11 월별, "포켓몬 도감" = 1.00)

| 주제 | 배율 | 최고 시점 | 사이트 검색 노출 |
| --- | --- | --- | --- |
| 포켓몬 카드 | 5.01 | 2026-05 | 거의 0 |
| 포켓몬 GO | 1.16 | 2026-07 | 약 1.4K |
| 포켓몬 도감 | 1.00 | 2026-09 | 핵심 영역 |
| 빵·띠부씰 | 0.57 | 2026-05 | 없음 |
| 상성 | 0.55 | 2026-07 | 핵심 영역 |
| 챔피언스 | 0.44 | 2026-04 | 약 2.2K(검색어 기준) |
| 레전드 Z-A | 0.16 | 2025-12 | 소량 |
| 신작·10세대 | 0.09 | 2026-02 | 소량 |

## 핵심 발견

1. **수익 천장이 낮다.** GA4 PV 기준 실효 RPM이 약 $0.07이라 노출 밀도를 3배로 올려도 월 약 $190(RPM 희석 미반영)에 그친다. 광고 최적화·트래픽·광고 외 수익을 함께 봐야 한다.
2. **수요가 카드로 이동했는데 사이트는 비어 있다.** 데이터랩 카드 5.01배, KREAM 2026년 1~4월 TCG 거래액 전년 동기 대비 +5,625%(단일 플랫폼 자체 발표). GO도 1.16배인데 노출이 거의 없다.
3. **2027년은 본가 신작과 Worlds가 겹친다.** 10세대 Winds/Waves(Switch 2, 2027, 날짜 미정), Worlds 2027-08-13~15 싱가포르. 자사 GA4는 챔피언스 모바일 출시(2026-06) 시점에 급증했다(상관, 인과 미확인).
4. **검색 클릭 감소는 상시 조건이다.** Google AI 요약 시 클릭 감소 연구가 다수이고, 네이버는 AI 브리핑을 2026년 말 전체 검색의 약 40%로 확대할 계획이다.
5. **경쟁 사이트 수익 모델은 "광고 + 후원·광고 제거 + 앱·제휴"로 수렴한다.** 한국어 도구 경쟁(OP.GG·GameWith 한국어판·pokical)이 이미 있어 `competitor-map.md`의 "한국어 도구 경쟁 거의 없음" 전제는 성립하지 않는다.
6. **소셜 유입은 미개척이고 데일리 퀴즈류가 검증된 바이럴 장치다.** Wordle은 공유 그리드 도입 후 급성장했고, 포켓몬판 Pokédle은 Semrush 추정 월 113만~170만 방문이다. 한국어 데일리 포켓몬 맞추기는 확인 범위에서 없다.

## 시장·수요 지형

### 본가·스핀오프

| 영역 | 확인된 사실 | 출처 | 신뢰도 |
| --- | --- | --- | --- |
| 10세대 Winds/Waves | 2026-02-27 Presents 공개, Switch 2 전용, 2027 전 세계 동시 발매, 날짜 미정 | [위키트리](https://www.wikitree.co.kr/articles/1121586), [Game Informer](https://gameinformer.com/pokemon-presents/2026/02/27/pokemon-winds-and-waves-is-arriving-next-year) | 연도 높음 |
| 출시 월 | 2027-11 유출 루머, 미확정 | [OpenCritic](https://opencritic.com/news/27474/pok-mon-winds-waves-leaked-release-date-is-earlier-than-wed-hoped) | 낮음 |
| 레전드 Z-A | 2026-09-30 기준 1,331만 장(단일 출처) | [RPG Site](https://www.rpgsite.net/news/21699-pokemon-legends-z-a-new-sales-numbers-13-31-million-switch-2) | 중간 |
| 챔피언스 | Switch 2026-04-08, 모바일 2026-06-17, 누적 2,000만 DL | [Inven Global](https://www.invenglobal.com/articles/24414/pok%C3%A9mon-champions-surpasses-20-million-cumulative-downloads-worldwide), [PocketGamer.biz](https://www.pocketgamer.biz/pokemon-champions-makes-72m-in-first-month-on-mobile/) | 중간 |
| 포코피아 | 2026-03 발매, 5개월 500만 장 이상 | [GamesRadar](https://www.gamesradar.com/au/games/pokemon/pokemon-pokopia-becomes-second-best-seller-on-switch-2-after-its-first-dlc-launch-as-nintendo-confirms-the-cozy-spin-off-has-hit-over-5-million-sales-in-5-months/) | 중간 |

한국 단독 DL·MAU 수치는 확인하지 못했다.

### 카드·GO

- **카드**: 닌자스피너 한국 발매 2026-05-01, KREAM 브랜드 3위·검색어 상위권을 포켓몬이 차지, 신제품 가격 인상 보도. [뉴시스](https://mobile.newsis.com/view/NISX20260514_0003629705)
- **카드 시세 공급**: KREAM 체결가 중심. 국내 시장 규모의 공신력 있는 통계는 찾지 못했다.
- **TCG Pocket**: MAU 감소, 성장 정점은 지났다. [Wargamer](https://www.wargamer.com/pokemon-trading-card-game/pocket-losing-players)
- **포켓몬 GO**: 평생 매출 $8.6B. 2026년 단독 수치는 못 찾았다. [PocketGamer.biz](https://www.pocketgamer.biz/pokemon-day-2026-legendaries-legacies-and-the-latest-opportunities-for-a-107bn-mobile-portfolio)

## 이벤트 캘린더 (2026-12 ~ 2027-12)

| 시점 | 이벤트 | 확실성 | 트래픽 가설 |
| --- | --- | --- | --- |
| 2026-12-16 | TCG Pocket 신규 확장 | 확정 | 카드 관심 소폭 |
| 2027-01-23~24 | Pokémon Team Masters 2027 (KINTEX, TCG) | 확정 | 국내 카드 관심 |
| 2027-02-19~21 / 27~28 | GO Tour 2027 (오프라인 / 글로벌, 알로라 테마) | 확정 | GO·알로라 폼 검색 |
| 2027-02-27 | 포켓몬 데이, Presents(관례) | 미확정 | **피크 1** — 10세대 정보 공개 시 도감 검색 급증 |
| 2027-06-17 | 챔피언스 모바일 1주년 | 확정 | 시즌·티어 조회 |
| 2027-08-13~15 | 월드 챔피언십, 싱가포르(한국과 시차 1시간) | 확정 | **피크 2** — 챔피언스 대전 정보 |
| 2027 (미정) | Winds/Waves 발매 | 연도만 확정 | **피크 3** — 출시 전후 도감·공략 검색 폭발 |

출처: [Shacknews Worlds 2027](https://www.shacknews.com/article/150547/pokemon-world-championships-singapore-2027-announced), [GO Tour 2027](https://pokemongo.com/en/news/save-the-date-go-tour-2027), [Team Masters 2027](https://www.invenglobal.com/articles/26619/pok%C3%A9mon-team-masters-2027-in-seoul-to-be-held-on-january-23-2027), [TCG Pocket 12/16](https://www.invenglobal.com/articles/29427/pok%C3%A9mon-tcg-pocket-to-launch-new-expansion-legend-of-the-silver-ocean-on-dec-16)

## 경쟁사·레퍼런스 수익 구조

| 사이트 | 확인된 수익 모델 | 출처 |
| --- | --- | --- |
| Serebii | Patreon 후원, iOS 도감 앱 | [serebii.net](https://www.serebii.net/) |
| PokémonDB | BuySellAds 경유 제한 광고(비용 충당 목적 명시) | [about](https://pokemondb.net/about) |
| Limitless TCG | Patreon 후원 시 광고 제거, TCGplayer 제휴 | [about](https://limitlesstcg.com/about) |
| Pikalytics | "Support Us", "Advertise" 메뉴, 앱 | [Pikalytics](https://pikalytics.com/team/championstournaments) |
| Pokémon Showdown | 기부 페이지 | [donate](https://pokemonshowdown.com/donate) |
| PvPoke | 1인 도구, 크리에이터 시각 자료로 쓰이며 성장, NitroPay 광고 | [NitroPay](https://blog.nitropay.com/publisher-showcase-pvpoke/) |
| PokeDoku | 2인 팀, 크리에이터 초청 퍼즐 운영 | [Pokémon GO Hub](https://pokemongohub.net/post/interview/meet-the-pokedoku-team/) |
| 한국 경쟁사(OP.GG·GameWith·나무위키·포딕) | 수익 모델·트래픽 공개 자료 미확인 | — |

공개 트래픽 추정(도구·기간이 달라 상호 비교 불가): PokémonDB 약 3,421만 방문(Semrush 2025-12), Serebii 약 1,839만 방문(Semrush 2026-02).

### 광고 네트워크 진입 요건

| 네트워크 | 요건 | 한국 트래픽 적합성 | 출처 |
| --- | --- | --- | --- |
| AdSense 오버레이(앵커·전면·사이드레일) | 계정 보유로 즉시 | 높음 | [도움말](https://support.google.com/adsense/answer/9261805) |
| Raptive | 월 25K PV, Tier-1 국가 트래픽 40~50% | 불가 | [Raptive](https://help.raptive.com/hc/en-us/articles/360032840891-How-do-I-apply-to-Raptive) |
| Mediavine / Journey | Tier-1 세션 기준 | 불가 | [Mediavine](https://www.mediavine.com/mediavine-application-review/) |
| Ezoic | 공식은 제한 없음, 2차 자료는 25만 사용자 상향 주장 | 확인 필요 | [Ezoic](https://support.ezoic.com/kb/article/getting-started-ezoics-requirements) |
| Playwire | 웹 월 50만 PV | 규모 충족, 한국 수용 확인 필요 | [FAQ](https://playwire.com/faq) |
| Freestar | 통상 월 100만 PV | 미달 | [Freestar](https://freestar.com/contact/) |
| 카카오 애드핏 | 승인·초청 매체 | 확인 필요 | [FAQ](https://kakaobusiness.gitbook.io/main/partner/adfit/faq) |
| 네이버 애드포스트 | 네이버 매체 운영자 | 일반 웹 불가로 보임 | [네이버](https://navercorp.com/media/pressReleasesDetail?seq=27910) |

한국 게임·엔터 카테고리 디스플레이 RPM 벤치마크는 신뢰할 공개 자료를 찾지 못했다. 이 조사의 가장 큰 공백이다.

## 트래픽 채널 트렌드

| 채널 | 확인된 내용 | 자사 영향(가정) |
| --- | --- | --- |
| Google | AI 요약 시 일반 결과 클릭률 15%→8%(Pew), 상위 CTR -58%(Ahrefs 상관), 현장실험 -38%. Seer는 2026-02 반등 보고 | 이름 단독 검색 CTR 약 0%와 같은 방향 |
| 네이버 | AI 브리핑 2026년 말 40% 확대 계획, 2026-07부터 AI 브리핑 내 광고. 클릭 영향 정량 자료 없음 | 네이버 세션이 Google과 비슷해 영향 큼 |
| AI 어시스턴트 | ChatGPT 240세션/28일 | 현재 미미 |
| 소셜 | 스레드 국내 798만(와이즈앱 2026-07). 자사 소셜 유입 약 96세션/월 | 미개척 |
| 커뮤니티 | 디시 미니·마이너 갤러리는 홍보성 외부 링크 금지 명시 | 직접 홍보 불가, "인용되기 좋은 URL" 전략 |

출처: [Pew](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/), [SEJ 현장실험](https://www.searchenginejournal.com/ai-overviews-cut-organic-clicks-38-field-study-finds/57314), [Seer](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update), [ceoscoredaily](https://www.ceoscoredaily.com/page/view/2026041616583694010), [MTN 스레드](https://news.mtn.co.kr/news-detail/2026091016192841238), [디시 마이너 갤러리 가이드](https://gall.dcinside.com/ajax/minor_ajax/minor_guide)

## 바이럴·리텐션 레퍼런스

| 장치 | 사례 | 시사점 |
| --- | --- | --- |
| 결과 공유 그리드 | Wordle: 공유 버튼 후 2021-11 90명 → 2022-01 200만 명 이상 ([WEF](https://www.weforum.org/stories/all/wordle-game-new-york-times-business-plan/)) | 스포일러 없는 결과 문자열이 핵심 |
| 데일리 포켓몬 퀴즈 | Pokédle(Semrush 월 100만 방문 이상), Squirdle, PokeDoku | 기존 실루엣 퀴즈 엔진·"포켓몬 맞추기" 검색 수요와 겹침 |
| 심리테스트 | SPTI 12일 약 980만 참여(2020) ([i-boss](https://www.i-boss.co.kr/ab-6141-53225)) | 한 번 터지지만 본업·수익 연결이 약함 |
| 스트리머 오버레이 | [pkmn-tournament-overlay-tool](https://github.com/FomTarro/pkmn-tournament-overlay-tool) | 방송 화면 브랜드 노출 |
| PWA 푸시 | iOS 16.4+ 홈 화면 웹앱에서만 푸시 가능 ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)) | 설치형 전환이 선행 |
| 카카오 친구톡 | 2025-12-31 종료, 유료 브랜드 메시지로 전환 ([카카오](https://www.kakaocorp.com/page/detail/11552)) | 1인 운영에 비추천 |

## PESTLE (실무 기회 중심)

| 요인 | 현황 | 영향도 | 기회·위험 |
| --- | --- | --- | --- |
| Political | 비공식 팬사이트 IP, 카드 데이터 수집·재게시, 맞춤형 광고 동의 | 중간 | [법무 확인 필요] 모든 외부 기회의 전제 |
| Economic | 한국 TCG 거래 급증, 한국어 트래픽 RPM이 낮다는 설(근거 약함) | 높음 | 카드는 광고 외 제휴 수익 가능성 |
| Social | 30주년 이후, 챔피언스 e스포츠화, 카드 수집 열풍 | 높음 | 카드·이벤트 정보 수요 |
| Technological | AI 요약(Google·네이버), Switch 2·모바일 챔피언스 | 높음 | 도구·계산형은 AI 대체가 어려움(가정) |
| Legal | 쿠팡 파트너스 기본 3%, 최대 7%(2026-07 보도, [ZDNet](https://zdnet.co.kr/view/?no=20260707141913)). 대가성 표시 의무 | 중간 | [법무 확인 필요] |
| Environmental | 해당 없음 | — | — |

## Porter 5 Forces

| 요인 | 평가 | 근거 |
| --- | --- | --- |
| 기존 경쟁 | 높음 | 챔피언스 도구는 OP.GG·GameWith·pokical, 도감은 나무위키·공식 도감 |
| 신규 진입 | 중간~높음 | 공개 데이터, 쇼다운 오픈소스 기반 |
| 대체재 | 매우 높음 | AI 요약, 나무위키, 유튜브, 공식 앱 |
| 구매자 교섭력 | 높음 | 광고 단가는 입찰, 무료 대체재 다수 |
| 공급자 교섭력 | 매우 높음 | 자연검색 의존, IP는 The Pokémon Company 소유 |

## 외부 기회 후보 풀

| # | 기회 | 유형 | 규모 단서 | 법적 |
| --- | --- | --- | --- | --- |
| A1 | AdSense 노출 밀도(앵커·전면·자동광고, 상세 슬롯). 정정: 자동광고는 이미 사용 중(2026-11 수익의 37%), [경쟁력 분석](../business/2026-12-06-revenue-traffic-growth.md) 정정 기록 참고 | 광고 | 단순 산술 월 약 $190 상한 | 낮음 |
| A2 | 네트워크 다변화 | 광고 | 한국 트래픽 승인 불확실 | 낮음 |
| A3 | 모바일 RPM 개선 | 광고 | 모바일 PV 약 63%, RPM 데스크톱의 절반 | 낮음 |
| B1 | 카드 콘텐츠 | 트래픽 | 수요 5.01배, 노출 0 | [법무 확인 필요] |
| B2 | GO 콘텐츠 | 트래픽 | 수요 1.16배 | [법무 확인 필요] |
| B3 | 빵·띠부씰·굿즈 정보 | 트래픽 | 0.57배 | [법무 확인 필요] |
| B4 | 10세대 선행·발표 직후 대응 체계 | 트래픽 | 2027 최대 피크 | 낮음 |
| B5 | 이로치 심화 | 트래픽 | 이로치 검색어 노출 122K, CTR 2.5% | 낮음 |
| B6 | 이름 단독 검색 CTR 회복 | 트래픽 | 상세 노출 1.67M | 낮음 |
| B8 | 챔피언스 시즌 메타 | 트래픽 | 노출 93K, CTR 0.43% | 낮음 |
| B9 | Discover·뉴스 | 트래픽 | 미확인 | 낮음 |
| B10 | SNS·커뮤니티 | 트래픽 | 소셜 유입 약 96세션/월 | 낮음 |
| B11 | AI 인용 구조 | 트래픽 | ChatGPT 240세션 | 낮음 |
| C1 | 제휴(쿠팡·카드샵) | 광고 외 | 수수료 3~7% | [법무 확인 필요] |
| C2 | 후원·광고 제거 | 광고 외 | 재방문 13.6K명 | [법무 확인 필요] |
| C3 | 앱·PWA | 광고 외/트래픽 | manifest 있음 | [법무 확인 필요] |
| C4 | B2B 데이터·API | 광고 외 | 근거 없음 | [법무 확인 필요] |
| C5 | 스폰서·직접 광고 | 광고 | 미확인 | 낮음 |
| C6 | 굿즈 | 광고 외 | 근거 없음 | [법무 확인 필요] |
| C7 | 오프라인 이벤트 정보 | 트래픽 | 일회성 | 낮음 |

## 불확실성 및 가정

1. 한국 게임·엔터 RPM 벤치마크가 없다. "한국이 낮다"는 근거는 계산기 사이트 한 곳이다.
2. 한국 경쟁사의 수익 모델·트래픽은 확인하지 못했다.
3. Semrush·Ahrefs·Similarweb 수치는 기간·정의가 달라 비교할 수 없다.
4. 10세대 출시일 2027-11은 루머이고, 2027 포켓몬 데이 Presents는 관례에 근거한 가정이다.
5. AI 요약 영향 연구는 미국·영어 중심이다.
6. KREAM 수치는 단일 플랫폼 자체 발표다.
7. 디시·아카라이브·카페·오픈채팅 회원 규모, 치지직 포켓몬 시청자 수는 공개 출처에서 찾지 못했다.

## BA 인풋 포인트

1. 광고 단가·밀도 개선만으로는 한계가 크다. 단순 산술(노출 3배 시 월 약 $190)을 기준선으로 자원 배분을 판단한다.
2. 카드·GO 데이터 수급 경로, PWA 전환 비용, 후원 도입 비용, 모바일 광고 구조를 내부 역량과 대조한다.
3. 2027 10세대 공개·발매 전 신규 포켓몬 페이지 생성 파이프라인과 대응 속도를 점검한다.
4. 상세 이름 단독 검색 CTR이 약 0%다. AI 요약이 대체하기 어려운 자산(이로치·폼·기술·도구)의 강약점을 평가한다.
5. 법무 확인 목록: IP 이미지·명칭, 카드 데이터, 대가성 표시, 후원 수령, 앱 스토어, 맞춤형 광고 동의.

## 참고 자료

- 시장·이벤트: [Vice](https://www.vice.com/en/article/pokemon-winds-and-waves-announced-gen-10-starters-revealed-release-date-delayed-to-2027/), [Nintendo Life](https://nintendolife.com/games/nintendo-switch-2/pokemon-winds-and-waves), [Pokémon Press Z-A DLC](https://press.pokemon.com/en/Pokemon-Legends-Z-A-Mega-Dimension-DLC-Available-Now), [Serebii 챔피언스 시즌](https://serebii.net/news/2026/13-May-2026.shtml), [VGC 포코피아](https://www.videogameschronicle.com/news/21-of-nintendo-switch-2-owners-have-bought-pokemon-pokopia/)
- 카드: [supple.kr](https://supple.kr/community/culture/135572662), [Sensor Tower TCG Pocket](https://sensortower.com/blog/pokemon-tcg-pocket-100-million-downloads)
- 바이럴: [Statista Wordle](https://statista.com/chart/26667/usage-of-wordle-and-other-online-games-in-the-us), [Semrush pokedle.net](https://nl.semrush.com/website/pokedle.net/overview)
- IP 집행 사례: [Kotaku Relic Castle](https://kotaku.com/pokemon-fan-games-relic-castle-shutdown-dmca-reason-1851359618)
- 내부: [`competitor-map.md`](../../specs/service/competitor-map.md), [`target-segment.md`](../../specs/service/target-segment.md), [2026-10-14 차기 기능 수요 조사](./2026-10-14-next-feature-demand.md)
