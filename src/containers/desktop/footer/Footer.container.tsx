import GoFooterNotice from '~/components/go/shared/GoFooterNotice.component'
import IntentLink from '~/components/link/IntentLink.component'

const Footer = () => {
  return (
    <footer className="w-full max-w-[1280px] mx-auto pt-16 pb-4">
      <p className="w-full h-6 leading-5 text-center text-primary-3">
        Pokémon and Pokémon character names are trademarks of Nintendo.
      </p>
      <p className="w-full h-6 leading-5 text-center text-primary-3">
        Pokémon content and materials are trademarks and copyrights of Nintendo
        or its licensors. All rights reserved.
      </p>
      <GoFooterNotice className="relative -top-0.5 w-full leading-6 text-center text-primary-3" />
      <nav className="w-full mt-2 text-center">
        <IntentLink
          href="/privacy"
          className="text-primary-3 underline underline-offset-2"
        >
          개인정보처리방침
        </IntentLink>
      </nav>
    </footer>
  )
}

export default Footer
