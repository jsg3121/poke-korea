import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import LinkButton from '~/components/button/LinkButton.component'
import GoPokemonGuide from '~/components/go/pokemon/GoPokemonGuide.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import GoPokemonForm from '~/containers/go/pokemon/GoPokemonForm.container'
import GoPokemonFormNav from '~/containers/go/pokemon/GoPokemonFormNav.container'
import { GO_PATH } from '~/containers/go/shared/goPath.module'

interface GoPokemonProps {
  /** 기본 폼이 첫 번째다 */
  forms: ReadonlyArray<GoPokemonFormFragment>
  sourceUpdatedAt: string
}

const GoPokemon = ({ forms, sourceUpdatedAt }: GoPokemonProps) => {
  return (
    <div className="w-full pb-8">
      <div className="flex flex-col gap-10 desktop:gap-16">
        {forms.map((form, index) => (
          <GoPokemonForm
            key={form.id}
            form={form}
            isFirst={index === 0}
            formNav={
              index === 0 && forms.length > 1 ? (
                <GoPokemonFormNav forms={forms} />
              ) : undefined
            }
          />
        ))}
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
