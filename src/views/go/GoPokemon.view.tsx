import GoPokemonGuide from '~/components/go/pokemon/GoPokemonGuide.component'
import GoDataNotice from '~/components/go/shared/GoDataNotice.component'
import IntentLink from '~/components/link/IntentLink.component'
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
        <GoPokemonGuide />
        {forms.map((form, index) => (
          <GoPokemonForm key={form.id} form={form} isFirst={index === 0} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <IntentLink
          href={GO_PATH}
          className="flex min-h-touch items-center rounded-2xl bg-primary-2 px-5 py-3 text-base text-white-1 transition-colors hover:bg-primary-3 hover:text-primary-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
        >
          <span aria-hidden="true">←&nbsp;</span>포켓몬 GO 홈으로 돌아가기
        </IntentLink>
      </div>

      <GoDataNotice sourceUpdatedAt={getGoDataMeta().sourceUpdatedAt} />
    </section>
  )
}

export default GoPokemon
