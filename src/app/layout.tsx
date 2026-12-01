import '@/assets/styles/globals.css'
import '@/assets/styles/swiper.css'
import CookieConsent from '@/components/CookieConsent'
import Footer from '@/components/footer/Footer'
import Header from '@/components/header/Header'
import Metrika from '@/components/metrika/Metrika'
import PageTransition from '@/components/pageTransition/PageTransition'
import ScrollToTop from '@/components/scrollToTop/ScrollToTop'
import { FONT_SWITCHER } from '@/constants/font.constants'
import { THEME } from '@/constants/theme.constants'
import { getFontInitScript } from '@/utils/fontPair.util'
import { AnimatePresence } from 'framer-motion'
import {
	Cormorant_Garamond,
	Golos_Text,
	Literata,
	Lora,
	Manrope,
	Montserrat,
	Raleway,
	Source_Sans_3
} from 'next/font/google'
import Script from 'next/script'
import type { ReactNode } from 'react'

const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-manrope',
	display: 'swap'
})

const golos = Golos_Text({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-golos',
	display: 'swap'
})

const cormorant = Cormorant_Garamond({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-cormorant',
	display: 'swap'
})

const sourceSans = Source_Sans_3({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-source-sans',
	display: 'swap'
})

const montserrat = Montserrat({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-montserrat',
	display: 'swap'
})

const raleway = Raleway({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-raleway',
	display: 'swap'
})

const literata = Literata({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-literata',
	display: 'swap'
})

const lora = Lora({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-lora',
	display: 'swap'
})

const yId = process.env.NEXT_PUBLIC_YID

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang='ru'
			data-theme={THEME}
			data-font={FONT_SWITCHER.defaultFont}
			className={`${manrope.variable} ${golos.variable} ${cormorant.variable} ${sourceSans.variable} ${montserrat.variable} ${raleway.variable} ${literata.variable} ${lora.variable}`}
			suppressHydrationWarning
		>
			<head>
				<meta
					name='viewport'
					content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
				/>
				<Script
					id='petrov-font-init'
					strategy='beforeInteractive'
					dangerouslySetInnerHTML={{ __html: getFontInitScript() }}
				/>
			</head>
			<body>
				<a href='#main-content' className='sr-only focus:not-sr-only'>
					Перейти к контенту
				</a>
				<AnimatePresence>
					<PageTransition>
						<Header highlighting />
						<main id='main-content'>{children}</main>
						<Footer />
					</PageTransition>
				</AnimatePresence>
				<CookieConsent
					timeoutInSeconds={5}
					boxClasses='grid grid-cols-[1fr_auto] items-center h-[120px] sm:h-[100px] md:h-[95px]'
				/>
				<ScrollToTop />
				{yId ? <Metrika yId={yId} /> : null}
			</body>
		</html>
	)
}
