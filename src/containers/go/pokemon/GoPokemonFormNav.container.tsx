import { GoPokemonFormFragment } from '~/graphql/typeGenerated'

interface GoPokemonFormNavProps {
  forms: ReadonlyArray<GoPokemonFormFragment>
}

const GoPokemonFormNav = ({ forms }: GoPokemonFormNavProps) => {
  return (
    <nav
      aria-label="폼 바로가기"
      className="w-full px-4 desktop:mx-auto desktop:max-w-7xl"
    >
      <ul className="flex flex-wrap gap-2">
        {forms.map((form) => (
          <li key={form.id} className="min-w-0">
            <a
              href={`#go-form-${form.id}`}
              className="flex min-h-touch items-center break-keep rounded-2xl border border-solid border-primary-3 px-3 text-sm font-semibold text-primary-4 transition-colors hover:border-primary-4 hover:bg-primary-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4"
            >
              {form.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default GoPokemonFormNav
