import { GoPokemonFormFragment, GoWeather } from '~/graphql/typeGenerated'
import { GoCatchCpInfo } from '~/components/go/pokemon/GoCatchCpCard.component'

const WEATHER_NAMES: Record<GoWeather, string> = {
  [GoWeather.CLEAR]: '맑음',
  [GoWeather.RAINY]: '비',
  [GoWeather.PARTLY_CLOUDY]: '약간 구름',
  [GoWeather.OVERCAST]: '구름',
  [GoWeather.WINDY]: '강풍',
  [GoWeather.SNOW]: '눈',
  [GoWeather.FOG]: '안개',
}

const getObjectJosa = (word: string): string => {
  const readable = word.replace(/[^가-힣A-Za-z0-9]+$/, '')
  const last = readable.charCodeAt(readable.length - 1)
  const isHangul = last >= 0xac00 && last <= 0xd7a3
  if (!isHangul) return '를'
  return (last - 0xac00) % 28 === 0 ? '를' : '을'
}

/**
 * 잡을 때의 100% CP를 화면에 필요한 값으로 바꾼다.
 *
 * @param form - 지금 보는 폼
 * @param isShadow - 그림자는 알·필드 리서치 값을 뺀다
 * @returns 그 모습으로 잡을 수 없으면 null
 */
export const toGoCatchCpInfo = (
  form: GoPokemonFormFragment,
  isShadow: boolean,
): GoCatchCpInfo | null => {
  const { catchCp } = form
  if (!catchCp) return null

  const { name, raid, raidBoosted, egg, research, boostedWeathers } = catchCp

  return {
    entries: [
      { label: '레이드', level: 20, cp: raid },
      { label: '레이드(날씨 부스트)', level: 25, cp: raidBoosted },
      ...(isShadow
        ? []
        : [
            { label: '알', level: 20, cp: egg },
            { label: '필드 리서치', level: 15, cp: research },
          ]),
    ],
    boostedWeatherNames: (boostedWeathers ?? []).map(
      (weather) => WEATHER_NAMES[weather],
    ),
    encounterText:
      name === form.name
        ? null
        : `레이드에서 이기면 ${name}${getObjectJosa(name)} 만나요. ${name}의 CP예요.`,
  }
}
