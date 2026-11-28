import { TELEGRAM_URL } from '@/constants/contacts.constants'
import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'
import { COMMERCIAL_PAGE_HREF, SERVICE_CARDS } from './services.data'

const linkClassName =
	'h-[47px] min-h-[47px] w-full items-center justify-center rounded-full border-[1.5px] border-[#e4ddd3] bg-base-100 px-[22px] font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-base-content transition-colors hover:bg-base-200 lg:h-[43px] lg:min-h-[43px] lg:w-auto lg:px-[18px]'

export const Services = () => {
	return (
		<FadeIn tag='section' className='cont py-12 lg:py-20'>
			<div className='flex flex-col gap-3.5 lg:gap-10'>
				<header className='flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-10'>
					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px] lg:w-[620px] lg:shrink-0 lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						Работаю с любой недвижимостью
					</h2>
					<p className='m-0 hidden text-lg leading-7 text-muted lg:block lg:flex-1'>
						Коммерческая и жилая: помогаю на любом этапе — от идеи и покупки до
						аренды, управления и продажи. Для каждого типа есть своя страница,
						ей удобно поделиться.
					</p>
				</header>

				<div className='flex flex-col gap-1.5 lg:contents'>
					<p className='m-0 text-[15px] leading-[22.5px] text-muted lg:hidden'>
						Коммерческая и жилая — на любом этапе, от идеи и покупки до аренды
						и продажи.
					</p>
					<div className='flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4'>
						<h3 className='m-0 font-[family-name:var(--font-manrope)] text-xl font-bold lg:text-[28px]'>
							Коммерческая недвижимость
						</h3>
						<Link
							href={COMMERCIAL_PAGE_HREF}
							className={`hidden lg:inline-flex ${linkClassName}`}
						>
							Всё о коммерческой →
						</Link>
					</div>
				</div>

				<ul className='m-0 grid list-none grid-cols-1 gap-3.5 p-0 lg:grid-cols-3 lg:gap-5'>
					{SERVICE_CARDS.map(card => (
						<li
							key={card.id}
							className='flex gap-3.5 rounded-[20px] bg-base-200 p-5 lg:flex-col lg:gap-4 lg:rounded-3xl lg:p-8'
						>
							<span
								className='flex size-9 shrink-0 items-center justify-center rounded-full bg-base-100 font-[family-name:var(--font-manrope)] text-[15px] font-bold lg:size-12 lg:text-lg'
								aria-hidden='true'
							>
								{card.number}
							</span>
							<div className='flex min-w-0 flex-col gap-1 lg:gap-4'>
								<h4 className='m-0 font-[family-name:var(--font-manrope)] text-lg font-bold leading-6 lg:text-2xl lg:leading-[30px]'>
									{card.title}
								</h4>
								<p className='m-0 text-sm leading-[21px] text-muted lg:hidden'>
									{card.descriptionMobile}
								</p>
								<p className='m-0 hidden text-base leading-[26px] text-muted lg:block'>
									{card.descriptionDesktop}
								</p>
							</div>
						</li>
					))}

					<li className='hidden lg:block'>
						<a
							href={TELEGRAM_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='flex h-full flex-col gap-4 rounded-3xl bg-secondary p-8 text-secondary-content transition-opacity hover:opacity-90'
						>
							<span
								className='flex size-12 items-center justify-center rounded-full bg-primary font-[family-name:var(--font-manrope)] text-lg font-bold text-primary-content'
								aria-hidden='true'
							>
								?
							</span>
							<span className='font-[family-name:var(--font-manrope)] text-2xl font-bold leading-[30px]'>
								Не нашли свою задачу?
							</span>
							<span className='text-base leading-[26px] text-[#cfcac2]'>
								Напишите — разберёмся, чем могу помочь.
							</span>
						</a>
					</li>
				</ul>

				<Link
					href={COMMERCIAL_PAGE_HREF}
					className={`inline-flex lg:hidden ${linkClassName}`}
				>
					Всё о коммерческой →
				</Link>
			</div>
		</FadeIn>
	)
}
