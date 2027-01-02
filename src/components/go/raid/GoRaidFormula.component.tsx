interface GoRaidFormulaProps {
  typeLabel: string
  /** 이 타입 공격이 약점인 타입이 있는지 여부 */
  hasWeakTarget: boolean
}

const GoRaidFormula = ({ typeLabel, hasWeakTarget }: GoRaidFormulaProps) => {
  return (
    <section
      aria-labelledby="go-raid-formula"
      className="w-full pt-10 desktop:pt-14"
    >
      <h2
        id="go-raid-formula"
        className="mb-4 text-xl font-semibold leading-tight text-primary-4 desktop:text-3xl"
      >
        순위 계산 방법
      </h2>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-primary-3">
        <li>
          {hasWeakTarget
            ? `레벨 40, 개체값 15/15/15인 포켓몬이 ${typeLabel} 타입이 약점(1.6배)인 상대를 공격할 때를 기준으로 해요.`
            : `레벨 40, 개체값 15/15/15인 포켓몬을 기준으로 해요. ${typeLabel} 타입 공격이 약점인 타입은 없어서 상성 배율 없이(1배) 계산해요.`}
        </li>
        <li>
          스페셜 어택은 {typeLabel} 타입만 보고, 노말 어택은 타입을 가리지 않고
          가장 점수가 높은 조합을 골라요.
        </li>
        <li>
          DPS(초당 데미지)에 버티는 힘(방어·체력)을 함께 반영한 점수로 줄을
          세워요. 그래서 DPS 순서와 다를 수 있어요. 1위 대비는 1위 점수와 비교한
          값이에요.
        </li>
        <li>기술, 점수, 타입이 모두 같은 폼은 한 줄로 묶었어요.</li>
        <li>
          회피, 날씨, 재입장 시간, 메가진화의 아군 강화, 보스별 기술은 반영하지
          않아요.
        </li>
      </ul>
    </section>
  )
}

export default GoRaidFormula
