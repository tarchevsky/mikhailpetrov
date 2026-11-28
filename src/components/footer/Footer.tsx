import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'

const Footer = () => {
	const year = new Date().getFullYear()

	return (
		<FadeIn>
			<footer className='border-t border-base-300'>
				<div className='cont flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-8'>
					<p className='font-[family-name:var(--font-manrope)] text-lg font-extrabold m-0'>
						Михаил Петров
					</p>
					<nav aria-label='Разделы сайта'>
						<ul className='flex flex-col gap-3 md:flex-row md:gap-7 m-0 p-0 list-none'>
							<li>
								<Link href='/' className='text-[15px] text-muted'>
									Недвижимость
								</Link>
							</li>
							<li>
								<Link href='/meetings' className='text-[15px] text-muted'>
									Встречи и консалтинг
								</Link>
							</li>
							<li>
								<Link href='/investing' className='text-[15px] text-muted'>
									Инвестирование
								</Link>
							</li>
						</ul>
					</nav>
					<p className='text-[13px] text-muted-light m-0'>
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
