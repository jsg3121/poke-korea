import { CHAMPIONS_DEFAULT_FORMAT_SLUG } from '~/utils/championsFormat.util'
import IntentLink from '~/components/link/IntentLink.component'

const CTA_LINK_CLASS =
  'flex h-full items-center justify-between rounded-2xl bg-primary-1 px-5 py-3 desktop:py-4 text-base text-primary-4 transition-colors hover:bg-primary-3 hover:text-primary-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-4'

const CTA_LINKS = [
  { href: '/type-effectiveness', label: '포켓몬 타입 상성표' },
  { href: '/list', label: '포켓몬 도감' },
  {
    href: `/champions/${CHAMPIONS_DEFAULT_FORMAT_SLUG}`,
    label: '포켓몬 챔피언스',
  },
]

const NatureCta = () => {
  return (
    <section
      aria-labelledby="nature-cta-heading"
      className="mt-8 w-full rounded-2xl bg-primary-2 p-4 desktop:mt-10 desktop:p-6"
    >
      <h2
        id="nature-cta-heading"
        className="mb-4 text-lg desktop:text-xl font-bold text-primary-4"
      >
        다음에는 어떤 걸 해볼까요?
      </h2>
      <ul className="grid grid-cols-1 gap-3 desktop:grid-cols-3 desktop:gap-4">
        {CTA_LINKS.map((link) => (
          <li key={link.href}>
            <IntentLink href={link.href} className={CTA_LINK_CLASS}>
              <span>{link.label}</span>
              <span aria-hidden="true">→</span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NatureCta
