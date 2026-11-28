import { FOOTER_NAV_LINKS } from '@/constants/nav.constants'
import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'

const Footer = () => {
	const year = new Date().getFullYear()

	return (
		<FadeIn>
			<footer className='border-t border-base-300'>
				<div className='cont flex flex-col gap-2.5 py-6 pb-8 lg:flex-row lg:items-center lg:gap-8 lg:pb-10 lg:pt-8'>
					<p className='m-0 font-[family-name:var(--font-manrope)] text-base font-extrabold lg:shrink-0 lg:text-lg'>
						Михаил Петров
					</p>

					<nav aria-label='Разделы сайта' className='lg:min-w-0 lg:flex-1'>
						<ul className='m-0 flex list-none flex-col gap-2.5 p-0 lg:flex-row lg:gap-7'>
							{FOOTER_NAV_LINKS.map(({ href, label }) => (
								<li key={href}>
									<Link
										href={href}
										className='text-sm text-muted lg:text-[15px]'
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<p className='m-0 text-xs text-muted-light lg:shrink-0 lg:text-[13px]'>
						© {year} ·{' '}
						<Link href='/privacy-policy' className='text-muted-light'>
							Политика конфиденциальности
						</Link>
					</p>
				</div>
			</footer>
		</FadeIn>
	)
}

export default Footer
