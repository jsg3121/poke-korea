import { GO_PATH } from '~/modules/goPath.module'
import LinkButton from '~/components/button/LinkButton.component'
import GoPokemonGuide from '~/components/go/pokemon/GoPokemonGuide.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import { GoRaidEntry } from '~/components/go/shared/goRaidEntry.types'
import GoPokemonForm from '~/containers/go/pokemon/GoPokemonForm.container'
import GoPokemonFormNav from '~/containers/go/pokemon/GoPokemonFormNav.container'
import GoPokemonHero from '~/containers/go/pokemon/GoPokemonHero.container'
import { GoFormItem } from '~/containers/go/pokemon/utils/goFormItems.util'

interface GoPokemonProps {
  items: ReadonlyArray<GoFormItem>
  activeItem: GoFormItem
  raidCounters: ReadonlyArray<GoRaidEntry>
  sourceUpdatedAt: string
}

const GoPokemon = ({
  items,
  activeItem,
  raidCounters,
  sourceUpdatedAt,
}: GoPokemonProps) => {
  return (
    <div className="w-full pb-8">
      <div className="flex flex-col gap-5 desktop:gap-8">
        <GoPokemonHero item={activeItem} />
        {items.length > 1 && (
          <GoPokemonFormNav items={items} activeSlug={activeItem.slug} />
        )}
        <GoPokemonForm item={activeItem} raidCounters={raidCounters} />
      </div>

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
