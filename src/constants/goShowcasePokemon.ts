import { PokemonType } from '~/graphql/typeGenerated'

import { TypeShowcasePokemon } from './typeShowcasePokemon'

export const GO_SHOWCASE_POKEMON: Record<
  PokemonType,
  ReadonlyArray<TypeShowcasePokemon>
> = {
  [PokemonType.NORMAL]: [
    { id: 901, name: '다투곰' },
    { id: 1024, name: '테라파고스' },
    { id: 493, name: '아르세우스' },
  ],
  [PokemonType.FIRE]: [
    { id: 937, name: '파라블레이즈' },
    { id: 936, name: '카디나르마' },
    { id: 4, name: '파이리' },
  ],
  [PokemonType.WATER]: [
    { id: 768, name: '갑주무사' },
    { id: 978, name: '싸리용' },
    { id: 902, name: '대쓰여너' },
  ],
  [PokemonType.GRASS]: [
    { id: 1, name: '이상해씨' },
    { id: 812, name: '고릴타' },
    { id: 1017, name: '오거폰' },
  ],
  [PokemonType.ELECTRIC]: [
    { id: 26, name: '라이츄' },
    { id: 1008, name: '미라이돈' },
    { id: 807, name: '제라오라' },
  ],
  [PokemonType.ICE]: [
    { id: 998, name: '드닐레이브' },
    { id: 131, name: '라프라스' },
    { id: 1002, name: '파오젠' },
  ],
  [PokemonType.FIGHTING]: [
    { id: 892, name: '우라오스' },
    { id: 903, name: '포푸니크' },
    { id: 1007, name: '코라이돈' },
  ],
  [PokemonType.POISON]: [
    { id: 94, name: '팬텀' },
    { id: 3, name: '이상해꽃' },
    { id: 1, name: '이상해씨' },
  ],
  [PokemonType.GROUND]: [
    { id: 445, name: '한카리아스' },
    { id: 901, name: '다투곰' },
    { id: 718, name: '지가르데' },
  ],
  [PokemonType.FLYING]: [
    { id: 6, name: '리자몽' },
    { id: 149, name: '망나뇽' },
    { id: 130, name: '갸라도스' },
  ],
  [PokemonType.PSYCHIC]: [
    { id: 936, name: '카디나르마' },
    { id: 475, name: '엘레이드' },
    { id: 376, name: '메타그로스' },
  ],
  [PokemonType.BUG]: [
    { id: 768, name: '갑주무사' },
    { id: 545, name: '펜드라' },
    { id: 15, name: '독침붕' },
  ],
  [PokemonType.ROCK]: [
    { id: 970, name: '킬라플로르' },
    { id: 306, name: '보스로라' },
    { id: 900, name: '사마자르' },
  ],
  [PokemonType.GHOST]: [
    { id: 937, name: '파라블레이즈' },
    { id: 1000, name: '타부자고' },
    { id: 478, name: '눈여아' },
  ],
  [PokemonType.DRAGON]: [
    { id: 1018, name: '브리두라스' },
    { id: 978, name: '싸리용' },
    { id: 890, name: '무한다이노' },
  ],
  [PokemonType.DARK]: [
    { id: 908, name: '마스카나' },
    { id: 658, name: '개굴닌자' },
    { id: 892, name: '우라오스' },
  ],
  [PokemonType.STEEL]: [
    { id: 448, name: '루카리오' },
    { id: 1018, name: '브리두라스' },
    { id: 823, name: '아머까오' },
  ],
  [PokemonType.FAIRY]: [
    { id: 282, name: '가디안' },
    { id: 778, name: '따라큐' },
    { id: 1006, name: '무쇠무인' },
  ],
}
