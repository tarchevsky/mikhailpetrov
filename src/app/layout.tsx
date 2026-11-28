import '@/assets/styles/globals.css'
import '@/assets/styles/swiper.css'
import CookieConsent from '@/components/CookieConsent'
import Footer from '@/components/footer/Footer'
import Header from '@/components/header/Header'
import Metrika from '@/components/metrika/Metrika'
import PageTransition from '@/components/pageTransition/PageTransition'
import ScrollToTop from '@/components/scrollToTop/ScrollToTop'
import { THEME } from '@/constants/theme.constants'
import { AnimatePresence } from 'framer-motion'
import { Golos_Text, Manrope } from 'next/font/google'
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

const yId = process.env.NEXT_PUBLIC_YID

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html
			lang='ru'
			data-theme={THEME}
			className={`${manrope.variable} ${golos.variable}`}
		>
			<head>
				<meta
					name='viewport'
					content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no'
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
