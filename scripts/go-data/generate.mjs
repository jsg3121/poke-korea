/**
 * 포켓몬 GO 정적 데이터(data/go/*.json)를 만든다.
 * 실행: node scripts/go-data/generate.mjs
 * 갱신 절차와 실패 대처는 같은 폴더의 README.md를 본다.
 */
import { mkdir, writeFile } from 'node:fs/promises'

const PVPOKE_URL =
  'https://raw.githubusercontent.com/pvpoke/pvpoke/master/src/data/gamemaster.json'
const GAME_MASTER_URL =
  'https://raw.githubusercontent.com/alexelgt/game_masters/master/GAME_MASTER.json'
const API_URL = 'https://api.poke-korea.com/graphql'
const IMAGE_URL = 'https://image-cdn.poke-korea.com'
const OUTPUT_DIR = new URL('../../data/go/', import.meta.url)
const IMAGE_CONCURRENCY = 10

const POKEMON_TYPES = new Set([
  'BUG',
  'DARK',
  'DRAGON',
  'ELECTRIC',
  'FAIRY',
  'FIGHTING',
  'FIRE',
  'FLYING',
  'GHOST',
  'GRASS',
  'GROUND',
  'ICE',
  'NORMAL',
  'POISON',
  'PSYCHIC',
  'ROCK',
  'STEEL',
  'WATER',
])

const KIND_ORDER = ['base', 'region', 'form', 'mega']

const REGION_BY_TOKEN = {
  alolan: '알로라',
  galarian: '가라르',
  hisuian: '히스이',
  paldean: '팔데아',
}

/**
 * 규칙으로 이름·이미지를 정할 수 없는 폼.
 * kind가 'base'면 그 도감번호의 기본 폼이다.
 */
const FORM_TABLE = new Map(
  [
    ['tauros_combat', '켄타로스 팔데아의 모습 (컴뱃종)', '212800', 'region'],
    ['tauros_blaze', '켄타로스 팔데아의 모습 (블레이즈종)', '212801', 'region'],
    ['tauros_aqua', '켄타로스 팔데아의 모습 (워터종)', '212802', 'region'],
    ['pikachu_rock_star', '하드록 피카츄', '25_2', 'form'],
    ['pikachu_pop_star', '아이돌 피카츄', '25_4', 'form'],
    ['pikachu_libre', '마스크드 피카츄', '25_6', 'form'],
    ['mewtwo_armored', '아머드 뮤츠', '150', 'form'],
    ['castform_sunny', '캐스퐁 태양의 모습', '351_1', 'form'],
    ['castform_rainy', '캐스퐁 빗방울의 모습', '351_2', 'form'],
    ['castform_snowy', '캐스퐁 설운의 모습', '351_3', 'form'],
    ['deoxys_attack', '테오키스 어택폼', '386_1', 'form'],
    ['deoxys_defense', '테오키스 디펜스폼', '386_2', 'form'],
    ['deoxys_speed', '테오키스 스피드폼', '386_3', 'form'],
    ['burmy_plant', '도롱충이', '412_0', 'base'],
    ['wormadam_plant', '도롱마담 초목도롱', '413_0', 'base'],
    ['wormadam_sandy', '도롱마담 모래땅도롱', '413_1', 'form'],
    ['wormadam_trash', '도롱마담 슈레도롱', '413_2', 'form'],
    ['cherrim_overcast', '체리꼬 네거폼', '421', 'base'],
    ['cherrim_sunny', '체리꼬 포지폼', '421_1', 'form'],
    ['rotom_heat', '히트로토무', '479_1', 'form'],
    ['rotom_wash', '워시로토무', '479_2', 'form'],
    ['rotom_frost', '프로스트로토무', '479_3', 'form'],
    ['rotom_fan', '스핀로토무', '479_4', 'form'],
    ['rotom_mow', '커트로토무', '479_5', 'form'],
    ['dialga_origin', '디아루가 오리진폼', '483_1', 'form'],
    ['palkia_origin', '펄기아 오리진폼', '484_1', 'form'],
    ['giratina_altered', '기라티나 어나더폼', '487', 'base'],
    ['giratina_origin', '기라티나 오리진폼', '487_1', 'form'],
    ['shaymin_land', '쉐이미 랜드폼', '492', 'base'],
    ['shaymin_sky', '쉐이미 스카이폼', '492_1', 'form'],
    ['tornadus_incarnate', '토네로스 화신폼', '641', 'base'],
    ['tornadus_therian', '토네로스 영물폼', '641_1', 'form'],
    ['thundurus_incarnate', '볼트로스 화신폼', '642', 'base'],
    ['thundurus_therian', '볼트로스 영물폼', '642_1', 'form'],
    ['landorus_incarnate', '랜드로스 화신폼', '645', 'base'],
    ['landorus_therian', '랜드로스 영물폼', '645_1', 'form'],
    ['enamorus_incarnate', '러브로스 화신폼', '905', 'base'],
    ['enamorus_therian', '러브로스 영물폼', '905_1', 'form'],
    ['kyurem_black', '블랙큐레무', '646_1', 'form'],
    ['kyurem_white', '화이트큐레무', '646_2', 'form'],
    ['keldeo_ordinary', '케르디오', '647', 'base'],
    ['keldeo_resolute', '케르디오 각오의 모습', '647_1', 'form'],
    ['genesect', '게노세크트', '649_0', 'base'],
    ['genesect_burn', '게노세크트 블레이즈', '649_1', 'form'],
    ['genesect_chill', '게노세크트 프리즈', '649_2', 'form'],
    ['genesect_douse', '게노세크트 아쿠아', '649_3', 'form'],
    ['genesect_shock', '게노세크트 라이트닝', '649_4', 'form'],
    ['meowstic', '냐오닉스 수컷의 모습', '678_0', 'base'],
    ['meowstic_female', '냐오닉스 암컷의 모습', '678_1', 'form'],
    ['pumpkaboo_average', '호바귀 중과종', '710', 'base'],
    ['pumpkaboo_small', '호바귀 소과종', '710', 'form'],
    ['pumpkaboo_large', '호바귀 대과종', '710', 'form'],
    ['pumpkaboo_super', '호바귀 특대과종', '710', 'form'],
    ['gourgeist_average', '펌킨인 중과종', '711', 'base'],
    ['gourgeist_small', '펌킨인 소과종', '711', 'form'],
    ['gourgeist_large', '펌킨인 대과종', '711', 'form'],
    ['gourgeist_super', '펌킨인 특대과종', '711', 'form'],
    ['zygarde', '지가르데 50%폼', '718', 'base'],
    ['zygarde_10', '지가르데 10%폼', '718_1', 'form'],
    ['zygarde_complete', '지가르데 퍼펙트폼', '718_2', 'form'],
    ['hoopa', '굴레에 빠진 후파', '720', 'base'],
    ['hoopa_unbound', '굴레를 벗어난 후파', '720_1', 'form'],
    ['oricorio_baile', '춤추새 이글이글스타일', '741', 'base'],
    ['oricorio_pom_pom', '춤추새 파칙파칙스타일', '741_1', 'form'],
    ['oricorio_pau', '춤추새 훌라훌라스타일', '741_2', 'form'],
    ['oricorio_sensu', '춤추새 하늘하늘스타일', '741_3', 'form'],
    ['lycanroc_midday', '루가루암 한낮의 모습', '745', 'base'],
    ['lycanroc_midnight', '루가루암 한밤중의 모습', '745_1', 'form'],
    ['lycanroc_dusk', '루가루암 황혼의 모습', '745_2', 'form'],
    ['minior_core', '메테노', '774_1', 'base'],
    ['necrozma_dusk_mane', '네크로즈마 황혼의 갈기', '800_1', 'form'],
    ['necrozma_dawn_wings', '네크로즈마 새벽의 날개', '800_2', 'form'],
    ['indeedee_male', '에써르 수컷의 모습', '876', 'base'],
    ['indeedee_female', '에써르 암컷의 모습', '876_1', 'form'],
    ['zacian_hero', '자시안', '888', 'base'],
    ['zacian_crowned_sword', '자시안 검왕', '888_1', 'form'],
    ['zamazenta_hero', '자마젠타', '889', 'base'],
    ['zamazenta_crowned_shield', '자마젠타 방패왕', '889_1', 'form'],
    ['urshifu_single_strike', '우라오스 일격의 태세', '892', 'base'],
    ['urshifu_rapid_strike', '우라오스 연격의 태세', '892_1', 'form'],
    ['oinkologne', '퍼퓨돈 수컷', '916', 'base'],
    ['oinkologne_female', '퍼퓨돈 암컷', '916_1', 'form'],
    ['tatsugiri_curly', '싸리용', '978', 'base'],
  ].map(([speciesId, name, imageCode, kind]) => [
    speciesId,
    { name, imageCode, kind },
  ]),
)

const COSTUME = '코스튬만 다르다'
const DUPLICATE = '다른 폼과 수치·타입·기술이 모두 같다'

/** 만들지 않는 폼과 그 사유 */
const EXCLUDED_FORMS = new Map([
  ['pikachu_5th_anniversary', COSTUME],
  ['pikachu_flying', COSTUME],
  ['pikachu_horizons', COSTUME],
  ['pikachu_kariyushi', COSTUME],
  ['pikachu_shaymin', COSTUME],
  ['burmy_sandy', DUPLICATE],
  ['burmy_trash', DUPLICATE],
  ['tatsugiri_droopy', DUPLICATE],
  ['tatsugiri_stretchy', DUPLICATE],
  ['swalotm', DUPLICATE],
])

/** 배우는 기술 목록에서 다른 기술로 바꿔 넣는 것 */
const MOVE_REPLACEMENTS = new Map([
  ['AEGISLASH_CHARGE_PSYCHO_CUT', 'PSYCHO_CUT'],
  ['AEGISLASH_CHARGE_AIR_SLASH', 'AIR_SLASH'],
])

/** PvPoke moveId → GAME_MASTER movementId. 두 원본의 ID가 다른 것 */
const PVE_MOVE_IDS = new Map([
  ['FUTURE_SIGHT', 'FUTURESIGHT'],
  ['PYRO_BALL', 'PYROBALL'],
  ['TECHNO_BLAST_DOUSE', 'TECHNO_BLAST_WATER'],
])

const errors = []
const notices = []

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const unique = (values) => [...new Set(values)]

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)

const groupBy = (items, getKey) => {
  const groups = new Map()
  for (const item of items) {
    const key = getKey(item)
    groups.set(key, [...(groups.get(key) ?? []), item])
  }
  return groups
}

const fetchJson = async (url, init) => {
  const response = await fetch(url, init)
  if (!response.ok) {
    throw new Error(`${url} 응답 ${response.status}`)
  }
  return response.json()
}

const requestApi = async (query, variables) => {
  const { data, errors: apiErrors } = await fetchJson(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  if (apiErrors) {
    throw new Error(`${API_URL} 오류: ${JSON.stringify(apiErrors)}`)
  }
  return data
}

/** API의 '구표기(신표기)' 이름에서 GO가 쓰는 새 표기만 남긴다 */
const toCurrentSkillName = (name) => name.replace(/^[^()]+\(([^()]+)\)$/, '$1')

const fetchSkillNames = async () => {
  const names = new Map()
  let after = null
  let hasNextPage = true

  while (hasNextPage) {
    const { getPokemonSkillList } = await requestApi(
      `query ($after: String) {
        getPokemonSkillList(input: { pagination: { first: 100, after: $after } }) {
          edges { node { identifier nameKo } }
          pageInfo { hasNextPage endCursor }
        }
      }`,
      { after },
    )
    for (const { node } of getPokemonSkillList.edges) {
      names.set(normalize(node.identifier), toCurrentSkillName(node.nameKo))
    }
    const { pageInfo } = getPokemonSkillList
    if (pageInfo.hasNextPage && pageInfo.endCursor === after) {
      throw new Error('기술 목록의 다음 페이지 커서가 바뀌지 않는다')
    }
    after = pageInfo.endCursor
    hasNextPage = pageInfo.hasNextPage
  }
  return names
}

const fetchKoreanNames = async () => {
  const [lists, skillNames] = await Promise.all([
    requestApi(`{
      getPokemonList { number name }
      getPokemonMegaEvolution { pokemonId name }
      getPokemonRegionForm { pokemonId name region }
    }`),
    fetchSkillNames(),
  ])
  return {
    baseNames: new Map(
      lists.getPokemonList.map(({ number, name }) => [number, name]),
    ),
    megas: groupBy(lists.getPokemonMegaEvolution, (item) => item.pokemonId),
    regions: groupBy(lists.getPokemonRegionForm, (item) => item.pokemonId),
    skillNames,
  }
}

const toPokemonType = (value, owner) => {
  const type = value.toUpperCase()
  if (!POKEMON_TYPES.has(type)) {
    errors.push(`알 수 없는 타입: ${owner} (${value})`)
  }
  return type
}

const isMegaTagged = ({ tags = [] }) =>
  tags.includes('mega') || tags.includes('supermega')

const toMoveSet = (source) => {
  const extraMoves = source.extraChargedMoves ?? []
  if (extraMoves.length > 0 && !isMegaTagged(source)) {
    notices.push(
      `메가가 아니라 제외한 추가 차지 기술: ${source.speciesId} (${extraMoves.join(', ')})`,
    )
  }
  const replace = (moveIds) =>
    unique(moveIds.map((id) => MOVE_REPLACEMENTS.get(id) ?? id))

  const fastMoves = replace(source.fastMoves)
  const chargedMoves = replace([
    ...source.chargedMoves,
    ...(isMegaTagged(source) ? extraMoves : []),
  ])
  const specialMoves = replace([
    ...(source.eliteMoves ?? []),
    ...(source.legacyMoves ?? []),
  ])
  const isLearned = (id) => fastMoves.includes(id) || chargedMoves.includes(id)
  const unknownMoves = specialMoves.filter((id) => !isLearned(id))
  if (unknownMoves.length > 0) {
    notices.push(
      `배우는 기술 목록에 없어 legacyMoves에서 뺀 기술: ${source.speciesId} (${unknownMoves.join(', ')})`,
    )
  }
  return {
    fastMoves,
    chargedMoves,
    legacyMoves: specialMoves.filter(isLearned),
  }
}

const getFormKind = (speciesId, hasTableBase) => {
  const tokens = speciesId.split('_')
  if (tokens.includes('mega') || tokens.includes('primal')) return 'mega'
  const tableEntry = FORM_TABLE.get(speciesId)
  if (tableEntry) return tableEntry.kind
  if (tokens.some((token) => Object.hasOwn(REGION_BY_TOKEN, token))) {
    return 'region'
  }
  return hasTableBase ? 'form' : 'base'
}

const findMegaIndex = (speciesId, candidates) => {
  const suffix = speciesId.split('_').at(-1)
  if (suffix === 'mega' || suffix === 'primal') return 0
  if (suffix === 'x' || suffix === 'y') {
    return candidates.findIndex(({ name }) =>
      name.endsWith(suffix.toUpperCase()),
    )
  }
  return -1
}

const findRegionIndex = (speciesId, candidates) => {
  const token = speciesId
    .split('_')
    .find((item) => Object.hasOwn(REGION_BY_TOKEN, item))
  return candidates.findIndex(({ region }) =>
    region.includes(REGION_BY_TOKEN[token]),
  )
}

const getNameAndImage = ({ dex, speciesId }, kind, korean) => {
  const tableEntry = FORM_TABLE.get(speciesId)
  if (tableEntry) {
    return { name: tableEntry.name, imageCode: tableEntry.imageCode }
  }
  if (kind === 'base') {
    return { name: korean.baseNames.get(dex), imageCode: String(dex) }
  }
  if (kind === 'form') return {}

  const isMega = kind === 'mega'
  const candidates = (isMega ? korean.megas : korean.regions).get(dex) ?? []
  const index = isMega
    ? findMegaIndex(speciesId, candidates)
    : findRegionIndex(speciesId, candidates)
  const matched = candidates[index]
  if (!matched) return {}

  const prefix = isMega ? '1' : '2'
  const number = String(dex).padStart(3, '0')
  return {
    name: matched.name,
    imageCode: `${prefix}${number}${String(index).padStart(2, '0')}`,
  }
}

const checkTablesAgainstSource = (sourceIds) => {
  for (const speciesId of FORM_TABLE.keys()) {
    if (!sourceIds.has(speciesId)) {
      errors.push(`대응표에 있는데 원본에 없음: ${speciesId}`)
    }
  }
  for (const speciesId of EXCLUDED_FORMS.keys()) {
    if (!sourceIds.has(speciesId)) {
      errors.push(`제외 목록에 있는데 원본에 없음: ${speciesId}`)
    }
  }
}

const checkForms = (forms) => {
  for (const [id, sameIdForms] of groupBy(forms, (form) => form.id)) {
    if (sameIdForms.length > 1) errors.push(`겹치는 폼 ID: ${id}`)
  }
  for (const [number, siblings] of groupBy(forms, (form) => form.number)) {
    const baseIds = siblings
      .filter(({ kind }) => kind === 'base')
      .map(({ id }) => id)
    if (baseIds.length !== 1) {
      errors.push(
        `기본 폼이 ${baseIds.length}개: ${number} (기본 ${baseIds.join(', ') || '없음'} / 전체 ${siblings.map(({ id }) => id).join(', ')})`,
      )
    }
  }
}

const buildForms = (sourcePokemon, korean) => {
  const released = sourcePokemon.filter((source) => source.released === true)
  const isShadow = ({ tags = [] }) => tags.includes('shadow')
  const normalSources = released.filter((source) => !isShadow(source))
  const sourceIds = new Set(normalSources.map(({ speciesId }) => speciesId))
  checkTablesAgainstSource(sourceIds)

  const shadows = new Map()
  for (const source of released.filter(isShadow)) {
    const pairId = source.speciesId.replace(/_shadow$/, '')
    if (!sourceIds.has(pairId) || pairId === source.speciesId) {
      errors.push(`짝이 없는 그림자: ${source.speciesId}`)
    }
    if (shadows.has(pairId)) {
      errors.push(`겹치는 그림자: ${source.speciesId}`)
    }
    if (EXCLUDED_FORMS.has(pairId)) {
      errors.push(`제외한 폼의 그림자: ${source.speciesId}`)
    }
    shadows.set(pairId, toMoveSet(source))
  }

  const tableBaseNumbers = new Set(
    normalSources
      .filter(({ speciesId }) => FORM_TABLE.get(speciesId)?.kind === 'base')
      .map(({ dex }) => dex),
  )

  const forms = normalSources
    .filter(({ speciesId }) => !EXCLUDED_FORMS.has(speciesId))
    .map((source) => {
      const { dex, speciesId, baseStats, types } = source
      const kind = getFormKind(speciesId, tableBaseNumbers.has(dex))
      const { name, imageCode } = getNameAndImage(source, kind, korean)
      if (!name || !imageCode) {
        errors.push(`이름·이미지를 찾지 못한 폼: ${dex} ${speciesId} (${kind})`)
      }
      return {
        id: speciesId,
        number: dex,
        name,
        kind,
        imageCode,
        types: types
          .filter((type) => type !== 'none')
          .map((type) => toPokemonType(type, speciesId)),
        attack: baseStats.atk,
        defense: baseStats.def,
        stamina: baseStats.hp,
        ...toMoveSet(source),
        shadow: shadows.get(speciesId) ?? null,
      }
    })
    .sort(
      (a, b) =>
        a.number - b.number ||
        KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) ||
        compare(a.id, b.id),
    )

  checkForms(forms)
  return forms
}

/** 메가 전용 기술의 movementId는 도감번호로 시작하고 X·Y는 접두사가 다르다 */
const getMegaMovePrefix = ({ id, number }) => {
  const suffix = id.split('_').at(-1)
  const variant = suffix === 'x' || suffix === 'y' ? `_${suffix}` : ''
  return `TEMP_EVOLUTION_MEGA${variant.toUpperCase()}_V${String(number).padStart(4, '0')}_`
}

const findMegaMoveSetting = (moveId, form, pveMoves) => {
  const prefix = getMegaMovePrefix(form)
  const candidates = [...pveMoves.values()].filter(({ movementId }) =>
    String(movementId).startsWith(prefix),
  )
  if (candidates.length === 1) return candidates[0]

  const originalName = normalize(moveId.replace(/_PLUS$/, ''))
  const matched = candidates.filter(({ movementId }) =>
    normalize(movementId).includes(originalName),
  )
  if (matched.length === 1) return matched[0]

  errors.push(
    `메가 전용 기술의 PvE 후보가 ${candidates.length}개: ${moveId} (${candidates.map(({ movementId }) => movementId).join(', ') || prefix})`,
  )
  return undefined
}

const findMoveSetting = (moveId, kind, pveMoves) => {
  if (moveId.startsWith('HIDDEN_POWER_')) {
    return pveMoves.get('HIDDEN_POWER_FAST')
  }
  const pveId = PVE_MOVE_IDS.get(moveId) ?? moveId
  const fastSetting =
    kind === 'fast' ? pveMoves.get(`${pveId}_FAST`) : undefined
  return fastSetting ?? pveMoves.get(pveId)
}

const getMoveName = (moveId, sourceName, skillNames) => {
  if (moveId.startsWith('HIDDEN_POWER_')) return '잠재파워'

  const originalName = sourceName.replace(/\(.*?\)|\+/g, '')
  const blastoiseOriginal = moveId.replace(/(_FAST)?_BLASTOISE$/, '')
  return (
    skillNames.get(normalize(moveId)) ??
    skillNames.get(normalize(originalName)) ??
    skillNames.get(normalize(blastoiseOriginal))
  )
}

/** 배우는 기술마다 종류와, 메가 전용이면 그 기술을 배우는 폼을 모은다 */
const collectLearnedMoves = (forms, megaMoveIds) => {
  const learned = new Map()
  const add = (moveId, kind, form) => {
    const entry = learned.get(moveId) ?? { kind, megaForms: [] }
    if (entry.kind !== kind) {
      errors.push(`빠른 기술이면서 차지 기술: ${moveId} (${form.id})`)
    }
    if (megaMoveIds.has(moveId)) entry.megaForms.push(form)
    learned.set(moveId, entry)
  }
  for (const form of forms) {
    for (const moveSet of [form, form.shadow]) {
      moveSet?.fastMoves.forEach((id) => add(id, 'fast', form))
      moveSet?.chargedMoves.forEach((id) => add(id, 'charged', form))
    }
  }
  return learned
}

const toPveValues = (setting) => ({
  power: setting.power ?? 0,
  durationMs: setting.durationMs,
  energy: Math.abs(setting.energyDelta ?? 0),
})

const buildMoves = (forms, gamemaster, gameMasterItems, skillNames) => {
  const sourceMoves = new Map(
    gamemaster.moves.map((move) => [move.moveId, move]),
  )
  const pveMoves = new Map(
    gameMasterItems.flatMap(({ data }) =>
      data?.moveSettings
        ? [[data.moveSettings.movementId, data.moveSettings]]
        : [],
    ),
  )
  const megaMoveIds = new Set(
    gamemaster.pokemon
      .filter(isMegaTagged)
      .flatMap(({ extraChargedMoves = [] }) => extraChargedMoves),
  )

  return [...collectLearnedMoves(forms, megaMoveIds)]
    .map(([id, { kind, megaForms }]) => {
      const source = sourceMoves.get(id)
      if (!source) {
        errors.push(`PvPoke 기술 목록에 없음: ${id}`)
        return null
      }

      const isMegaMove = megaForms.length > 0
      const type = toPokemonType(source.type, id)
      const koreanName = getMoveName(id, source.name, skillNames)
      if (!koreanName) {
        errors.push(`한국어 이름을 찾지 못한 기술: ${id} (${source.name})`)
      }

      const settings = isMegaMove
        ? megaForms.map((form) => findMegaMoveSetting(id, form, pveMoves))
        : [findMoveSetting(id, kind, pveMoves)]
      const setting = settings[0]
      if (settings.some((item) => !item)) {
        errors.push(`PvE 수치를 찾지 못한 기술: ${id} (${kind})`)
        return null
      }

      const values = toPveValues(setting)
      if (
        settings.some(
          (item) =>
            JSON.stringify(toPveValues(item)) !== JSON.stringify(values),
        )
      ) {
        errors.push(
          `폼마다 PvE 수치가 다른 메가 전용 기술: ${id} (${megaForms.map((form) => form.id).join(', ')})`,
        )
      }
      if (isMegaMove && setting.pokemonType !== `POKEMON_TYPE_${type}`) {
        errors.push(
          `메가 전용 기술의 타입이 다름: ${id} (${type} / ${setting.movementId} ${setting.pokemonType})`,
        )
      }
      if (!(values.durationMs > 0)) {
        errors.push(`시간이 없는 기술: ${id} (${setting.movementId})`)
      }

      return {
        id,
        name: isMegaMove ? `${koreanName}+` : koreanName,
        type,
        kind,
        ...values,
      }
    })
    .filter((move) => move !== null)
    .sort((a, b) => compare(a.id, b.id))
}

const checkImages = async (forms) => {
  const queue = unique(
    forms
      .filter(({ kind, imageCode }) => kind !== 'base' && imageCode)
      .map(({ imageCode }) => imageCode),
  )
  const checkNext = async () => {
    while (queue.length > 0) {
      const imageCode = queue.shift()
      const url = `${IMAGE_URL}/${imageCode}`
      try {
        const { status } = await fetch(url, { method: 'HEAD' })
        if (status !== 200) errors.push(`이미지 응답 ${status}: ${url}`)
      } catch (error) {
        errors.push(`이미지 요청 실패: ${url} (${error.message})`)
      }
    }
  }
  await Promise.all(Array.from({ length: IMAGE_CONCURRENCY }, checkNext))
}

const toJsonLines = (items) =>
  `[\n${items.map((item) => `  ${JSON.stringify(item)}`).join(',\n')}\n]\n`

const main = async () => {
  const [gamemaster, gameMasterItems, korean] = await Promise.all([
    fetchJson(PVPOKE_URL),
    fetchJson(GAME_MASTER_URL),
    fetchKoreanNames(),
  ])

  const sourceUpdatedAt = gamemaster.timestamp.slice(0, 10)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sourceUpdatedAt)) {
    errors.push(`기준일 형식이 다름: ${gamemaster.timestamp}`)
  }

  const forms = buildForms(gamemaster.pokemon, korean)
  const moves = buildMoves(
    forms,
    gamemaster,
    gameMasterItems,
    korean.skillNames,
  )
  await checkImages(forms)

  notices.forEach((notice) => console.log(`참고: ${notice}`))
  if (errors.length > 0) {
    console.error(`\n문제 ${errors.length}건. 파일을 쓰지 않았다.`)
    unique(errors).forEach((error) => console.error(`- ${error}`))
    process.exitCode = 1
    return
  }

  await mkdir(OUTPUT_DIR, { recursive: true })
  await Promise.all([
    writeFile(new URL('pokemon.json', OUTPUT_DIR), toJsonLines(forms)),
    writeFile(new URL('moves.json', OUTPUT_DIR), toJsonLines(moves)),
    writeFile(
      new URL('meta.json', OUTPUT_DIR),
      `${JSON.stringify({ sourceUpdatedAt })}\n`,
    ),
  ])

  console.log(`폼: ${forms.length}`)
  console.log(`도감번호: ${new Set(forms.map(({ number }) => number)).size}`)
  console.log(`그림자: ${forms.filter(({ shadow }) => shadow).length}`)
  console.log(`기술: ${moves.length}`)
  console.log(`기준일: ${sourceUpdatedAt}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
