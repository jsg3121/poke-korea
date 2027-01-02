import { changeColor } from '~/modules/changeColor.module'
import { getImageSrc } from '~/modules/image.module'
import { pokemonNumberFormat } from '~/modules/pokemonCard.module'
import { getTypeLabel } from '~/modules/typeParams.module'
import GoPokemonImage from '~/components/go/shared/GoPokemonImage.component'
import {
  GO_SHADOW_FOG_BACKGROUND,
  GO_SHADOW_GLOW_CLASS,
} from '~/components/go/shared/goShadowGlow.constants'
import Tag from '~/components/tag/Tag.component'

import { GoFormItem } from './utils/goFormItems.util'

interface GoPokemonHeroProps {
  item: GoFormItem
}

const GoPokemonHero = ({ item }: GoPokemonHeroProps) => {
  const { form, name, isShadow } = item
  const imageShadowClassName = isShadow
    ? GO_SHADOW_GLOW_CLASS.large
    : '[filter:drop-shadow(0px_5px_5px_#000000)]'
  const typeText = form.types.map(getTypeLabel).join('/')
  const maxCps = [
    { level: 50, value: form.maxCpLevel50 },
    { level: 40, value: form.maxCpLevel40 },
  ]
  const colors = changeColor(form.types)
  const gradientStyle =
    colors.length === 1
      ? { background: `${colors[0]}66` }
      : {
          background: `linear-gradient(135deg, ${colors[0]}88 35%, ${colors[1]}88 65%)`,
        }

  return (
    <div className="relative w-full">
      <div className="absolute inset-0 bg-white" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={gradientStyle}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center gap-4 px-4 py-4 desktop:mx-auto desktop:max-w-7xl desktop:flex-row desktop:gap-16 desktop:py-6 desktop:pl-16">
        <div className="relative shrink-0">
          {isShadow && (
            <div
              className="pointer-events-none absolute -inset-[6%] blur-[10px]"
              style={{ backgroundImage: GO_SHADOW_FOG_BACKGROUND }}
              aria-hidden="true"
            />
          )}
          <GoPokemonImage
            src={getImageSrc({ imageCode: form.imageCode, isShiny: false })}
            alt={`${typeText} 타입 포켓몬 ${form.name}의 이미지`}
            imageSize={{ width: 288, height: 288 }}
            sizeClassName={`h-48 w-48 ${imageShadowClassName} desktop:h-72 desktop:w-72`}
            isHighPriority
          />
        </div>

        <div className="flex w-full min-w-0 flex-col items-center gap-2 desktop:w-auto desktop:flex-1 desktop:items-start">
          <p className="text-xs font-semibold text-black-2 desktop:text-base">
            No.{pokemonNumberFormat(form.number)}
          </p>
          <h1 className="break-keep text-center text-2xl font-bold text-black-2 desktop:text-left desktop:text-4xl">
            {name}
          </h1>
          <ul className="flex gap-2" aria-label="타입">
            {form.types.map((type) => (
              <li key={type}>
                <Tag type={type} />
              </li>
            ))}
          </ul>

          <dl className="mt-2 flex w-full max-w-sm gap-2">
            {maxCps.map(({ level, value }) => (
              <div
                key={level}
                className="min-w-0 flex-1 rounded-xl bg-primary-1 px-3 py-2 text-center text-primary-4 desktop:max-w-44"
              >
                <dt className="text-xs desktop:text-sm">
                  최대 CP (레벨 {level})
                </dt>
                <dd className="m-0 text-xl font-bold desktop:text-2xl">
                  {value.toLocaleString('ko-KR')}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-center text-xs text-black-2 desktop:text-left">
            개체값 15/15/15 기준이에요.
          </p>
        </div>
      </div>
    </div>
  )
}

export default GoPokemonHero
