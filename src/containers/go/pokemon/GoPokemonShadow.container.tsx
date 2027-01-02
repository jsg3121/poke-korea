import { GoPokemonFormFragment } from '~/graphql/typeGenerated'
import {
  GO_SHADOW_ATTACK,
  GO_SHADOW_DEFENSE,
} from '~/containers/go/shared/go.constants'

interface GoPokemonShadowProps {
  form: GoPokemonFormFragment
}

const GoPokemonShadow = ({ form }: GoPokemonShadowProps) => {
  const battleStats = [
    { label: '공격', base: form.attack, multiplier: GO_SHADOW_ATTACK },
    { label: '방어', base: form.defense, multiplier: GO_SHADOW_DEFENSE },
  ]

  return (
    <div className="mt-5 border-t border-solid border-primary-2 pt-5 desktop:mt-6 desktop:pt-6">
      <p className="text-base leading-relaxed text-primary-1">
        최대 CP와 능력치는 일반과 같아요. 배틀에서는 공격이 {GO_SHADOW_ATTACK}
        배, 방어가 {GO_SHADOW_DEFENSE.toFixed(2)}배로 적용돼요.
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        {battleStats.map(({ label, base, multiplier }) => (
          <div
            key={label}
            className="rounded-xl bg-primary-1/10 px-3 py-2 text-center text-primary-1"
          >
            <dt className="text-xs desktop:text-sm">배틀 적용 {label}</dt>
            <dd className="m-0 text-lg font-bold">
              {Math.round(base * multiplier)}
              <span className="ml-1 text-xs font-normal">(일반 {base})</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default GoPokemonShadow
