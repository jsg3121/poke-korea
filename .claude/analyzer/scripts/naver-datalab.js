#!/usr/bin/env node
/**
 * 네이버 데이터랩 검색어 트렌드 조회 (네이버 API HUB).
 *
 * 사용법:
 *   node .claude/analyzer/scripts/naver-datalab.js [옵션]
 *
 *   --group="이름:키워드1,키워드2"  비교할 그룹. 여러 번 지정할 수 있다
 *   --groups=경로.json              그룹 파일 { "이름": ["키워드", ...] }. --group과 함께 써도 된다
 *   --anchor="이름:키워드1,..."     기준 그룹. 모든 호출에 넣어 호출 간 크기를 맞춘다.
 *                                   그룹이 5개를 넘으면 필수
 *   --start=YYYY-MM-DD   시작일 (기본: 1년 전. 2016-01-01부터 조회 가능)
 *   --end=YYYY-MM-DD     종료일 (기본: 어제)
 *   --unit=week          date|week|month (기본 week)
 *   --device=pc|mo       기기 필터 (생략 시 전체)
 *   --gender=m|f         성별 필터 (생략 시 전체)
 *   --ages=1,2           연령 코드 필터 (생략 시 전체)
 *   --json=경로           결과를 JSON으로 저장
 *
 * 예:
 *   node ... naver-datalab.js --group="카드:포켓몬 카드,포켓몬카드" --group="GO:포켓몬고,포켓몬 GO"
 *   node ... naver-datalab.js --anchor="도감:포켓몬 도감,포켓몬도감" --groups=groups.json --unit=month
 *
 * 값은 요청 안의 최댓값을 100으로 둔 상대 지수다. 해석 주의사항은
 * .claude/skills/metrics-analysis/references/interpretation.md를 따른다.
 *
 * 키 파일은 저장소 밖(기본 ~/.config/poke-korea/naver-api-hub.json)에 두고
 * 경로만 참조한다. 필드는 clientId, clientSecret.
 */

const fs = require('fs')
const os = require('os')
const path = require('path')

const ENDPOINT = 'https://naverapihub.apigw.ntruss.com/search-trend/v1/search'
const KEY_PATH =
  process.env.NAVER_API_HUB_KEY_PATH ||
  path.join(os.homedir(), '.config/poke-korea/naver-api-hub.json')
const GROUPS_PER_CALL = 5
const SAFE_KEYWORDS_PER_GROUP = 5
const MIN_START = '2016-01-01'

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`))
  return hit ? hit.split('=').slice(1).join('=') : fallback
}

const argAll = (name) =>
  process.argv
    .filter((a) => a.startsWith(`--${name}=`))
    .map((a) => a.split('=').slice(1).join('='))

const daysAgo = (n) =>
  new Date(Date.now() - n * 86400000).toISOString().slice(0, 10)

/** "이름:키워드1,키워드2" → { name, keywords }. 이름을 생략하면 첫 키워드가 이름이 된다 */
const parseGroup = (spec) => {
  const colon = spec.indexOf(':')
  const name = colon >= 0 ? spec.slice(0, colon).trim() : ''
  const keywords = spec
    .slice(colon + 1)
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean)
  if (!keywords.length) throw new Error(`키워드가 없는 그룹: "${spec}"`)
  return { name: name || keywords[0], keywords }
}

const loadKey = () => {
  if (!fs.existsSync(KEY_PATH)) {
    throw new Error(
      `네이버 API HUB 키를 찾을 수 없다: ${KEY_PATH}\n` +
        `.claude/analyzer/index.md의 "네이버 API HUB 연동" 절을 참고해 발급·배치할 것.`,
    )
  }
  const key = JSON.parse(fs.readFileSync(KEY_PATH, 'utf8'))
  if (!key.clientId || !key.clientSecret) {
    throw new Error(`키 파일에 clientId·clientSecret이 없다: ${KEY_PATH}`)
  }
  return key
}

const request = async (key, body) => {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'X-NCP-APIGW-API-KEY-ID': key.clientId,
      'X-NCP-APIGW-API-KEY': key.clientSecret,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  const text = await res.text()
  if (!res.ok) {
    throw new Error(`데이터랩 오류(${res.status}): ${text.slice(0, 500)}`)
  }
  return JSON.parse(text).results
}

/** 호출 단위로 묶는다. 기준 그룹이 있으면 매 호출 맨 앞에 넣는다 */
const toBatches = (groups, anchor) => {
  if (!anchor) {
    if (groups.length > GROUPS_PER_CALL) {
      throw new Error(
        `그룹 ${groups.length}개는 한 번에 조회할 수 없다(최대 ${GROUPS_PER_CALL}개). ` +
          `호출마다 값이 따로 매겨지므로 --anchor로 기준 그룹을 지정해야 합칠 수 있다.`,
      )
    }
    return [groups]
  }
  const size = GROUPS_PER_CALL - 1
  const batches = []
  for (let i = 0; i < groups.length; i += size) {
    batches.push([anchor, ...groups.slice(i, i + size)])
  }
  return batches
}

const average = (values) =>
  values.length ? values.reduce((s, v) => s + v, 0) / values.length : 0

const main = async () => {
  const groups = argAll('group').map(parseGroup)
  const groupsFile = arg('groups')
  if (groupsFile) {
    const json = JSON.parse(fs.readFileSync(groupsFile, 'utf8'))
    for (const [name, keywords] of Object.entries(json)) {
      groups.push({ name, keywords })
    }
  }
  const anchorSpec = arg('anchor')
  const anchor = anchorSpec ? parseGroup(anchorSpec) : null

  if (!groups.length) {
    console.error('--group 또는 --groups로 비교할 그룹을 지정할 것.')
    process.exit(1)
  }
  const names = [anchor, ...groups].filter(Boolean).map((g) => g.name)
  const duplicated = names.find((n, i) => names.indexOf(n) !== i)
  if (duplicated) throw new Error(`그룹 이름이 겹친다: "${duplicated}"`)

  for (const g of [anchor, ...groups].filter(Boolean)) {
    if (g.keywords.length > SAFE_KEYWORDS_PER_GROUP) {
      console.warn(
        `경고: "${g.name}" 키워드 ${g.keywords.length}개 — 문서마다 그룹당 상한이 ` +
          `${SAFE_KEYWORDS_PER_GROUP}개·20개로 달라 거부될 수 있다.`,
      )
    }
  }

  const base = {
    startDate: arg('start', daysAgo(366)),
    endDate: arg('end', daysAgo(1)),
    timeUnit: arg('unit', 'week'),
  }
  if (base.startDate < MIN_START) {
    throw new Error(`시작일은 ${MIN_START} 이후여야 한다: ${base.startDate}`)
  }
  const device = arg('device')
  const gender = arg('gender')
  const ages = arg('ages')
  if (device) base.device = device
  if (gender) base.gender = gender
  if (ages) base.ages = ages.split(',')

  const key = loadKey()
  const batches = toBatches(groups, anchor)

  // 기간 0인 구간은 응답에서 빠지므로 원본을 먼저 모은 뒤 전체 기간으로 채운다
  const raw = []
  for (const batch of batches) {
    const results = await request(key, {
      ...base,
      keywordGroups: batch.map((g) => ({
        groupName: g.name,
        keywords: g.keywords,
      })),
    })
    raw.push(
      Object.fromEntries(
        results.map((r) => [
          r.title,
          new Map(r.data.map((d) => [d.period, d.ratio])),
        ]),
      ),
    )
  }

  const periods = [
    ...new Set(
      raw.flatMap((call) => Object.values(call).flatMap((m) => [...m.keys()])),
    ),
  ].sort()

  const series = {}
  const coverage = {}
  let anchorRef = null
  for (const call of raw) {
    let scale = 1
    if (anchor) {
      const anchorSum = [...call[anchor.name].values()].reduce(
        (s, v) => s + v,
        0,
      )
      if (!anchorSum) {
        throw new Error(
          `기준 그룹 "${anchor.name}"의 검색량이 0이라 크기를 맞출 수 없다.`,
        )
      }
      if (anchorRef === null) anchorRef = anchorSum
      scale = anchorRef / anchorSum
    }
    for (const [name, data] of Object.entries(call)) {
      if (series[name]) continue
      series[name] = periods.map((p) => (data.get(p) ?? 0) * scale)
      coverage[name] = data.size
    }
  }

  const anchorAvg = anchor ? average(series[anchor.name]) : null
  const summary = Object.entries(series).map(([name, values]) => {
    const peakIndex = values.indexOf(Math.max(...values))
    const avg = average(values)
    return {
      group: name,
      average: avg,
      latest: values.at(-1),
      peak: values[peakIndex],
      peakPeriod: periods[peakIndex],
      periods: `${coverage[name]}/${periods.length}`,
      vsAnchor: anchorAvg ? avg / anchorAvg : null,
    }
  })
  summary.sort((a, b) => b.average - a.average)

  console.log(
    `기간 ${base.startDate} ~ ${base.endDate} / 단위 ${base.timeUnit} / 호출 ${batches.length}회`,
  )
  const filters = [
    device && `device=${device}`,
    gender && `gender=${gender}`,
    ages && `ages=${ages}`,
  ].filter(Boolean)
  if (filters.length) console.log(`필터 ${filters.join(' ')}`)
  if (anchor) console.log(`기준 그룹 "${anchor.name}" (배율 1.00)`)
  console.log('')

  const f = (n) => n.toFixed(1).padStart(6)
  for (const r of summary) {
    console.log(
      `${r.group.slice(0, 20).padEnd(20)} 평균 ${f(r.average)} 최근 ${f(
        r.latest,
      )} 최고 ${f(r.peak)} (${r.peakPeriod}) 응답 ${r.periods.padStart(7)}` +
        (r.vsAnchor === null ? '' : ` 배율 ${r.vsAnchor.toFixed(2)}`),
    )
  }

  const out = arg('json')
  if (out) {
    fs.writeFileSync(
      out,
      JSON.stringify(
        {
          request: { ...base, anchor, groups },
          periods,
          series,
          summary,
        },
        null,
        2,
      ),
    )
    console.log(`\n저장: ${out}`)
  }
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e.message)
    process.exit(1)
  })
}

module.exports = { request }
