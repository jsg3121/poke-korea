import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import LinkButton from '~/components/button/LinkButton.component'
import GoPokemonGuide from '~/components/go/pokemon/GoPokemonGuide.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import GoPokemonForm from '~/containers/go/pokemon/GoPokemonForm.container'
import GoPokemonFormSwitch from '~/containers/go/pokemon/GoPokemonFormSwitch.container'
import GoPokemonHero from '~/containers/go/pokemon/GoPokemonHero.container'
import { getGoFormItems } from '~/containers/go/pokemon/utils/goFormItems.util'
import { GO_PATH } from '~/containers/go/shared/goPath.module'

interface GoPokemonProps {
  /** 기본 폼이 첫 번째다 */
  forms: ReadonlyArray<GoPokemonFormFragment>
  sourceUpdatedAt: string
}

const GoPokemon = ({ forms, sourceUpdatedAt }: GoPokemonProps) => {
  const items = getGoFormItems(forms)
  const panels = items.map((item) => {
    const nameId = `go-form-name-${item.hash}`
    return {
      hash: item.hash,
      label: item.label,
      nameId,
      hero: <GoPokemonHero item={item} nameId={nameId} />,
      content: <GoPokemonForm item={item} />,
    }
  })

  return (
    // 해시가 붙은 링크로 들어오면 Next.js가 이 요소를 화면 맨 위로 맞추므로 헤더 높이만큼 띄운다
    <div className="w-full scroll-mt-16 pb-8 desktop:scroll-mt-32">
      <GoPokemonFormSwitch pageTitle={items[0].title} panels={panels} />

      <div className="mt-5 w-full px-4 desktop:mx-auto desktop:mt-8 desktop:max-w-7xl">
        <div className="flex flex-col gap-5 desktop:gap-8">
          <GoPokemonGuide />
          <LinkButton href={GO_PATH} variant="secondary" fullWidth showArrow>
            포켓몬 GO 홈으로 이동
          </LinkButton>
        </div>
        <GoDataNotice sourceUpdatedAt={sourceUpdatedAt} />
      </div>
    </div>
  )
}

export default GoPokemon
