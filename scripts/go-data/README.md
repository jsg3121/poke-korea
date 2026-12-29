# 포켓몬 GO 데이터 갱신

`/go` 화면이 쓰는 `data/go/*.json`을 만드는 스크립트다. JSON은 손으로 고치지 않는다. 다시 실행하면 덮어쓰기 때문이다.

## 언제 갱신하는가

- 시즌이 바뀔 때 (약 3개월마다)
- 기술 위력·에너지가 크게 개편됐을 때
- 새 메가진화나 새 포켓몬이 출시됐을 때

## 실행

레포 루트에서 실행한다. 원본은 메모리에서만 쓰고 저장하지 않는다.

```bash
node scripts/go-data/generate.mjs
```

## 결과 확인

1. 종료 코드가 0이고 폼·도감번호·그림자·기술 수와 기준일이 출력된다. 2026-12-24 원본은 폼 1,132개, 도감번호 955종, 그림자 483개다.
2. `git diff data/go`로 바뀐 줄을 본다. 배열 항목 하나가 한 줄이라 바뀐 포켓몬과 기술만 나온다. 원본이 그대로면 바뀐 줄이 없어야 한다.
3. 수가 줄었으면 원본에서 무엇이 빠졌는지 확인한 뒤 커밋한다.

## 실패할 때

문제가 하나라도 있으면 목록을 출력하고, 파일을 쓰지 않은 채 종료 코드 1로 끝난다. 고치는 곳은 모두 `generate.mjs` 안에 있다.

| 출력 | 고치는 곳 |
| --- | --- |
| 이름·이미지를 찾지 못한 폼, 기본 폼이 0개 또는 2개 이상 | `FORM_TABLE`에 폼을 추가한다. 코스튬이거나 다른 폼과 수치가 같으면 `EXCLUDED_FORMS`에 사유와 함께 넣는다 |
| 대응표·제외 목록에 있는데 원본에 없음 | 원본에서 바뀐 `speciesId`로 고치거나 항목을 지운다 |
| PvE 수치를 찾지 못한 기술 | 두 원본의 ID가 다르면 `PVE_MOVE_IDS`에 추가한다 |
| 메가 전용 기술의 PvE 후보가 0개 또는 2개 이상 | `getMegaMovePrefix`의 접두사 규칙을 원본의 `movementId`와 비교한다 |
| 한국어 이름을 찾지 못한 기술 | 포케 코리아 API에 기술이 있는지 확인하고 `getMoveName`을 고친다 |
| 이미지 응답이 200이 아님 | 이미지가 올라갔는지 확인한다. 일시적인 오류면 다시 실행한다 |

## 배포

데이터만 바뀌면 패치 버전으로 배포한다.

## 출처와 이용 조건

| 출처 | 쓰는 것 | 이용 조건 |
| --- | --- | --- |
| [PvPoke](https://github.com/pvpoke/pvpoke) | 종족값, 타입, 배우는 기술, 출시 여부 | MIT |
| [alexelgt/game_masters](https://github.com/alexelgt/game_masters) | 기술의 PvE 위력·시간·에너지 | 라이선스 표시가 없다. README에 "educational use only"라고 적혀 있다 |
| 포케 코리아 API | 포켓몬·기술의 한국어 이름 | 자체 데이터 |

## 섹션을 내려야 할 때

1.69.0 릴리즈 머지 커밋을 되돌린다. 되돌리기 어려우면 아래를 함께 지운다.

- `src/app/go`, `src/views/go`, `src/containers/go`, `src/components/go`
- `src/constants/goJsonLd.ts`
- `data/go`, `scripts/go-data`
- `src/app/sitemap.ts`의 GO 항목
- `src/containers/home/HomeHubLinks.container.tsx`의 GO 카드
- `next.config.js`의 `/go` 규칙
