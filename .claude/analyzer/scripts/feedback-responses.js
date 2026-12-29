#!/usr/bin/env node
/**
 * '기능/오류 신고' 폼 응답 조회 (응답 스프레드시트, 읽기 전용).
 *
 * 사용법:
 *   node .claude/analyzer/scripts/feedback-responses.js [옵션]
 *
 *   --start=YYYY-MM-DD   시작일, 포함 (기본: 종료일 29일 전)
 *   --end=YYYY-MM-DD     종료일, 포함 (기본: 오늘, 한국 날짜)
 *
 * 결과는 표준 출력으로만 낸다. 다른 조회 스크립트와 달리 --json 저장 옵션이 없다.
 * 자유 입력란에 연락처 같은 개인정보가 섞일 수 있어 파일로 남기지 않는다.
 *
 * 시트 ID는 공개 저장소에 적지 않는다. FEEDBACK_SHEET_ID 환경변수나
 * ~/.config/poke-korea/feedback-sheet.json의 spreadsheetId에서 읽는다.
 *
 * 예:
 *   node ... feedback-responses.js --start=2026-12-01 --end=2026-12-31
 */

const fs = require('fs')
const os = require('os')
const path = require('path')
const { getAccessToken } = require('./google-auth')

const SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly'
const API = 'https://sheets.googleapis.com/v4/spreadsheets'
const CONFIG_PATH = path.join(
  os.homedir(),
  '.config/poke-korea/feedback-sheet.json',
)
const TAB = process.env.FEEDBACK_SHEET_TAB || '설문지 응답 시트2'

const HEADER = {
  submittedAt: '타임스탬프',
  type: '어떤 것을 제보하는건가요?',
  page: '발생한 페이지',
}

const DAY_MS = 86400000
const KST_OFFSET_MS = 9 * 3600000
// 시트 날짜 시리얼(1899-12-30 기준)에서 1970-01-01에 해당하는 값
const UNIX_EPOCH_SERIAL = 25569

const parseArgs = (argv) => {
  const options = {}
  argv.forEach((raw) => {
    const matched = raw.match(/^--(start|end)=(.+)$/)
    if (!matched) {
      throw new Error(
        `지원하지 않는 옵션: ${raw}\n--start=YYYY-MM-DD, --end=YYYY-MM-DD만 쓸 수 있다.`,
      )
    }
    options[matched[1]] = matched[2]
  })
  return options
}

const assertDate = (name, value) => {
  const time = Date.parse(`${value}T00:00:00Z`)
  const valid =
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(time) &&
    new Date(time).toISOString().slice(0, 10) === value
  if (!valid) {
    throw new Error(`--${name}은 YYYY-MM-DD 형식의 날짜여야 한다: ${value}`)
  }
}

const resolvePeriod = ({ start, end }) => {
  const endDate =
    end ?? new Date(Date.now() + KST_OFFSET_MS).toISOString().slice(0, 10)
  assertDate('end', endDate)
  const startDate =
    start ??
    new Date(Date.parse(`${endDate}T00:00:00Z`) - 29 * DAY_MS)
      .toISOString()
      .slice(0, 10)
  assertDate('start', startDate)
  if (startDate > endDate) {
    throw new Error(`시작일이 종료일보다 늦다: ${startDate} > ${endDate}`)
  }
  return { start: startDate, end: endDate }
}

const resolveSheetId = () => {
  if (process.env.FEEDBACK_SHEET_ID) return process.env.FEEDBACK_SHEET_ID
  const id = fs.existsSync(CONFIG_PATH)
    ? JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8')).spreadsheetId
    : undefined
  if (!id) {
    throw new Error(
      `응답 시트 ID를 찾을 수 없다: ${CONFIG_PATH}\n` +
        `.claude/analyzer/index.md의 "신고 폼 응답 사전 준비" 절을 참고할 것.`,
    )
  }
  return id
}

const fetchRows = async () => {
  const sheetId = resolveSheetId()
  const token = await getAccessToken([SCOPE])
  const range = encodeURIComponent(`'${TAB.replace(/'/g, "''")}'`)
  const res = await fetch(
    `${API}/${encodeURIComponent(sheetId)}/values/${range}?valueRenderOption=UNFORMATTED_VALUE`,
    { headers: { Authorization: `Bearer ${token}` } },
  )
  const json = await res.json()
  if (!res.ok) {
    throw new Error(
      `Sheets 오류(${res.status}): ${json.error?.message ?? '알 수 없음'}\n` +
        `400이면 탭 이름("${TAB}"), 403이면 API 활성화와 시트 공유, 404면 시트 ID를 확인할 것.`,
    )
  }
  return json.values ?? []
}

const toWallTime = (serial) =>
  new Date(Math.round((serial - UNIX_EPOCH_SERIAL) * DAY_MS))
    .toISOString()
    .slice(0, 19)
    .replace('T', ' ')

/**
 * 기간 안의 신고 폼 응답을 읽는다.
 *
 * @param {{ start: string, end: string }} period 시작일·종료일(YYYY-MM-DD, 둘 다 포함)
 * @returns {Promise<{ responses: object[], unreadable: number[] }>} 응답 목록과 제출 시각을 읽지 못한 행 번호
 */
const getResponses = async ({ start, end }) => {
  const [headerRow = [], ...rows] = await fetchRows()
  const headers = headerRow.map((h) => String(h).trim())
  const column = Object.fromEntries(
    Object.entries(HEADER).map(([key, title]) => [key, headers.indexOf(title)]),
  )
  const missing = Object.keys(HEADER).filter((key) => column[key] === -1)
  if (missing.length > 0) {
    throw new Error(
      `"${TAB}" 탭에서 문항을 찾을 수 없다: ${missing.map((key) => HEADER[key]).join(', ')}\n` +
        `폼 문항이나 연결된 탭이 바뀌었으면 스크립트의 HEADER와 TAB을 맞출 것.`,
    )
  }

  const known = new Set(Object.values(column))
  const responses = []
  const unreadable = []

  rows.forEach((cells, index) => {
    if (cells.every((cell) => String(cell).trim() === '')) return
    const row = index + 2
    const serial = cells[column.submittedAt]
    if (typeof serial !== 'number') {
      unreadable.push(row)
      return
    }
    const submittedAt = toWallTime(serial)
    const date = submittedAt.slice(0, 10)
    if (date < start || date > end) return

    const answers = {}
    cells.forEach((cell, i) => {
      const value = String(cell).trim()
      if (known.has(i) || value === '') return
      answers[headers[i] || `(제목 없는 열 ${i + 1})`] = value
    })
    responses.push({
      row,
      submittedAt,
      type: String(cells[column.type] ?? '').trim(),
      page: String(cells[column.page] ?? '').trim(),
      answers,
    })
  })

  return { responses, unreadable }
}

const main = async () => {
  const period = resolvePeriod(parseArgs(process.argv.slice(2)))
  const { responses, unreadable } = await getResponses(period)

  console.log(
    `기간 ${period.start} ~ ${period.end} / 탭 ${TAB} / 응답 ${responses.length}건`,
  )
  if (unreadable.length > 0) {
    console.log(
      `제출 시각을 읽지 못해 제외한 행 ${unreadable.length}개: ${unreadable.join(', ')}`,
    )
  }
  console.log(`\n${JSON.stringify(responses, null, 2)}`)
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e.message)
    process.exit(1)
  })
}

module.exports = { getResponses }
