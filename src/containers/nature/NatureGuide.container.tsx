import { NATURES } from './shared/nature.constants'

const HEADING_CLASS =
  'mb-4 border-b border-solid border-primary-4 pb-3 text-xl desktop:text-3xl font-semibold text-primary-4 leading-tight'

const ITEM_CLASS = 'text-base text-primary-4 leading-relaxed'

const NatureGuide = () => {
  const neutralNames = Object.values(NATURES)
    .filter((nature) => nature.increased === null)
    .map((nature) => nature.name)
    .join('·')

  return (
    <>
      <section
        className="w-full pt-8 desktop:pt-10"
        aria-labelledby="nature-guide-reading"
      >
        <h2 id="nature-guide-reading" className={HEADING_CLASS}>
          성격 보정 읽는 법
        </h2>
        <ul className="flex w-full list-disc flex-col gap-3 pl-5">
          <li className={ITEM_CLASS}>
            성격은 공격·방어·특수공격·특수방어·스피드 중 하나를 10% 올리고 다른
            하나를 10% 내려요.
          </li>
          <li className={ITEM_CLASS}>체력(HP)은 성격의 영향을 받지 않아요.</li>
          <li className={ITEM_CLASS}>
            {neutralNames} 5가지 성격은 상승 능력치와 하락 능력치가 같아
            능력치가 변하지 않아요.
          </li>
        </ul>
      </section>

      <section
        className="w-full pt-8 desktop:pt-10"
        aria-labelledby="nature-guide-change"
      >
        <h2 id="nature-guide-change" className={HEADING_CLASS}>
          포켓몬 성격을 정하거나 바꾸는 방법 (본가 시리즈 기준)
        </h2>
        <ul className="flex w-full list-disc flex-col gap-3 pl-5">
          <li className={ITEM_CLASS}>
            <b>싱크로</b>: 특성이 싱크로인 포켓몬을 앞세우면 야생 포켓몬이 같은
            성격으로 나오기 쉬워져요. 확률과 적용 조건은 작품마다 달라요.
          </li>
          <li className={ITEM_CLASS}>
            <b>변함없는돌</b>: 부모 포켓몬에게 지니게 하고 알을 얻으면 그 부모의
            성격이 자식에게 유전돼요. 에메랄드부터 블랙·화이트까지는 확률로,
            블랙2·화이트2부터는 확정으로 유전돼요.
          </li>
          <li className={ITEM_CLASS}>
            <b>민트</b>: 소드·실드부터 등장한 민트를 먹이면 성격 이름은 그대로
            두고 능력치 보정만 민트에 맞게 바뀌어요.
          </li>
        </ul>
      </section>
    </>
  )
}

export default NatureGuide
