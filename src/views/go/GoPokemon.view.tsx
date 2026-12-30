import LinkButton from '~/components/button/LinkButton.component'
import GoPokemonGuide from '~/components/go/pokemon/GoPokemonGuide.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import PageHeader from '~/components/pageHeader/PageHeader.component'
import GoPokemonForm from '~/containers/go/pokemon/GoPokemonForm.container'
import { getGoDataMeta } from '~/containers/go/shared/goData.module'
import { GO_PATH } from '~/containers/go/shared/goPath.module'
import { GoForm } from '~/containers/go/shared/goPokemon.types'

interface GoPokemonProps {
  /** 기본 폼이 첫 번째다 */
  forms: ReadonlyArray<GoForm>
}

const GoPokemon = ({ forms }: GoPokemonProps) => {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pb-8">
      <PageHeader
        title={`포켓몬고 ${forms[0].name}`}
        description="포켓몬 GO의 최대 CP와 능력치, 배우는 기술, 레이드 티어를 확인하세요."
      />

      <div className="flex flex-col gap-6 desktop:gap-8">
        {forms.map((form, index) => (
          <GoPokemonForm key={form.id} form={form} isFirst={index === 0} />
        ))}
        <GoPokemonGuide />
        <LinkButton href={GO_PATH} variant="secondary" fullWidth showArrow>
          포켓몬 GO 홈으로 이동
        </LinkButton>
      </div>

      <GoDataNotice sourceUpdatedAt={getGoDataMeta().sourceUpdatedAt} />
    </section>
  )
}

export default GoPokemon
