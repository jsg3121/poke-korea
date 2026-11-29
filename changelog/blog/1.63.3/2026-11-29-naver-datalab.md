---
slug: naver-datalab
title: '네이버 데이터랩 검색 수요를 지표 분석에 연결'
description: 'GA4·Search Console 분석에서 사이트 밖 네이버 검색 수요를 함께 보도록 데이터랩 검색어 트렌드 조회 스크립트와 metrics-analysis 해석 지침을 추가했다.'
authors: [jsg3121, claude]
tags: [docs]
---

# 네이버 데이터랩 검색 수요를 지표 분석에 연결

> **작업 날짜**: 2026-11-29
> **브랜치**: `feature/1.63.3-naver-datalab`

## 📋 작업 개요

**작업 유형**: 문서 (하네스) + 분석 스크립트
**담당**: Claude Code

## 🎯 작업 목표

- 트래픽을 분석할 때 네이버 시장 전체의 검색 수요를 같은 자리에서 조회할 수 있게 한다.
- **기회 찾기**: 수요는 큰데 우리 사이트 유입이 없는 주제를 찾는다.
- **원인 구분**: 배포 전후로 유입이 변했을 때 시장 수요가 변한 것인지 사이트 때문인지 가른다.

<!-- truncate -->

## 📉 왜 필요했나

`metrics-analysis`가 조회하는 GA4·Search Console·애드센스·BigQuery는 모두 **우리 사이트 안의 데이터**다. 유입이 줄었을 때 그게 검색 수요 자체가 줄어서인지 순위·배포 때문인지 판단할 근거가 없었고, 어떤 주제에 수요가 몰려 있는지도 알 수 없었다.

네이버 데이터랩 검색어 트렌드가 그 빈칸을 채운다. 다만 개발자센터 방식은 2026-07-31부터 신규 신청이 막혔고 네이버 클라우드 플랫폼의 API HUB로 이관돼, 엔드포인트·헤더가 예전 문서와 다르다([API HUB 개요](https://guide.ncloud-docs.com/docs/apihub-overview), [검색어 트렌드 API](https://api.ncloud-docs.com/docs/naver-api-hub-search-trend)).

## ✨ 주요 변경사항

| 파일 | 변경 |
| --- | --- |
| `.claude/analyzer/scripts/naver-datalab.js` | 신규. API HUB 검색어 트렌드 조회 |
| `.claude/analyzer/index.md` | "네이버 API HUB 연동" 절 추가 — 사전 준비, 사용법, 설정값, Google 트렌드 미지원 사유. 자격증명 표에 키 위치 추가 |
| `.gitignore` | 키 파일 방어 패턴 `*api-hub*.json` 추가 |
| `.claude/skills/metrics-analysis/SKILL.md` | 트리거·소스 선택 표에 데이터랩 추가, "시장 수요와 함께 보기"(기회 찾기·원인 구분) 절 추가 |
| `.claude/skills/metrics-analysis/references/queries.md` | "검색 수요 (네이버 데이터랩)" 표준 조회 추가 |
| `.claude/skills/metrics-analysis/references/interpretation.md` | "데이터랩 값은 상대 지수다" 해석 주의 추가 |

설치·사용법은 `analyzer/index.md`, 값 읽는 법은 `interpretation.md`에만 두고 서로 링크한다.

### 스크립트의 두 가지 보정

데이터랩 값은 검색량이 아니라 **요청 안의 최댓값을 100으로 둔 상대 지수**이고, 한 호출에 그룹을 5개까지만 넣을 수 있다. 그대로 쓰면 두 가지가 틀어진다.

- **호출 간 크기**: 그룹이 5개를 넘으면 `--anchor`로 지정한 기준 그룹을 모든 호출에 넣고, 기준 그룹 합계가 첫 호출과 같아지도록 값을 다시 맞춘다. 기준 그룹 없이 5개를 넘기면 실행을 거부한다.
- **빠진 기간**: 검색량이 0인 기간은 응답에서 빠진다. 전체 기간을 0으로 채운 뒤 평균을 내고, 출력에 `응답 n/N`을 표시한다.

```bash
node .claude/analyzer/scripts/naver-datalab.js \
  --anchor="도감:포켓몬 도감,포켓몬도감" --groups=groups.json --unit=month
```

## ⚠️ 구현 시 고려한 점

| 안 | 판단 | 이유 |
| --- | --- | --- |
| 데이터랩 검색어 트렌드만 연동 | 채택 | 시장 수요 추이라는 목적에 맞고, 월 50,000건 한도로 충분하다 |
| 네이버 검색 API(블로그·카페·뉴스) 함께 연동 | 기각 | 콘텐츠 검색 결과라 수요 지표가 아니다. 이번 범위에서 제외했다 |
| Google 트렌드 연동 | 기각 | 일반 공개 공식 API가 없고(알파는 승인제), 비공식 엔드포인트는 자동 요청을 429로 막았다 |
| 네이버 서치어드바이저 연동 | 기각 | 사이트 유입 검색어를 내려주는 공식 API를 확인하지 못했다 |

## 🔍 검증

- 실제 API로 네 가지 경우를 실행했다: 그룹 3개 단일 호출, 기준 그룹 + 6그룹(2회 호출, 배율·JSON 저장), 기준 그룹 없이 6그룹(안내 후 exit 1), 기기·성별·연령 필터.
- 키 파일 이름이 새 `.gitignore` 패턴에 걸리는 것을 `git check-ignore`로 확인했다.
- 변경 파일 모두 Prettier 검사를 통과했다.
- 실제 분석 세션에서 `metrics-analysis` 스킬이 새 트리거로 호출되는지는 확인하지 않았다.

## 📌 참고 사항

- 키는 `~/.config/poke-korea/naver-api-hub.json`(`clientId`·`clientSecret`, 권한 600)에 두고 `NAVER_API_HUB_KEY_PATH`로 바꿀 수 있다.
- 우리 사이트에 들어온 네이버 검색어는 여전히 API로 볼 수 없다. 데이터랩은 시장 전체 수요라 이를 대신하지 못한다.
