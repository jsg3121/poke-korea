const GoPokemonGuide = () => {
  return (
    <aside
      aria-label="수치와 기술 표시 안내"
      className="w-full rounded-2xl bg-primary-2 p-4 desktop:p-5"
    >
      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-white-1 desktop:text-base">
        <li>기술의 위력·시간·에너지는 레이드·체육관 배틀 기준이에요.</li>
        <li>
          에너지는 노말 어택이면 한 번에 모으는 양, 스페셜 어택이면 한 번에 쓰는
          양이에요.
        </li>
        <li>
          <b>레거시</b> 기술은 지금 일반 기술머신으로 배울 수 없고, 이벤트나
          대단한 기술머신이 필요할 수 있어요.
        </li>
      </ul>
    </aside>
  )
}

export default GoPokemonGuide
