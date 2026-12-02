import PageHeader from '~/components/pageHeader/PageHeader.component'
import NatureCta from '~/containers/nature/NatureCta.container'
import NatureGuide from '~/containers/nature/NatureGuide.container'
import NatureList from '~/containers/nature/NatureList.container'
import NatureMatrix from '~/containers/nature/NatureMatrix.container'

const Nature = () => {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-4 pb-8">
      <PageHeader
        title="포켓몬 성격표"
        description="포켓몬 성격 25가지 중 20가지는 능력치 하나를 10% 올리고 다른 하나를 10% 내려요. 나머지 5가지는 능력치가 변하지 않아요."
      />

      <div className="flex flex-col">
        <NatureMatrix />
        <div className="order-first desktop:order-none">
          <NatureList />
        </div>
      </div>

      <NatureGuide />
      <NatureCta />
    </section>
  )
}

export default Nature
