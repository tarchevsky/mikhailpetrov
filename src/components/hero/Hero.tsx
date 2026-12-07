import {
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import Image from 'next/image'
import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'

const TAGS = ['Недвижимость, консультации, ритейл', 'Москва'] as const
const TAGS_MOBILE = ['Недвижимость и консультации', 'Москва'] as const

export const Hero = () => {
	return (
		<FadeIn tag='section' className='cont pb-12 pt-2 lg:pb-20 lg:pt-10'>
			<div className='flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-16'>
				<div className='order-2 flex flex-1 flex-col gap-5 lg:order-1 lg:gap-7'>
					<ul className='m-0 flex list-none flex-wrap gap-2 p-0' aria-label='Теги'>
						{TAGS.map((tag, index) => (
							<li
								key={tag}
								className='rounded-full bg-base-200 px-3.5 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold lg:px-4 lg:py-2 lg:text-[13px]'
							>
								<span className='lg:hidden'>{TAGS_MOBILE[index]}</span>
								<span className='hidden lg:inline'>{tag}</span>
							</li>
						))}
					</ul>

					<div className='flex items-start gap-2'>
						<h1 className='m-0 font-[family-name:var(--font-manrope)] text-[34px] font-bold leading-10 tracking-[-1px] lg:text-[64px] lg:leading-[70px] lg:tracking-[-2px]'>
							Выбираю недвижимость, в которой есть будущее
						</h1>
						<UpdateMarker blockId='home-hero' className='mt-3' />
					</div>

					<p className='m-0 text-base leading-[25px] text-muted lg:hidden'>
						Владение, сохранение капитала, рост стоимости. Помогаю выбирать
						недвижимость, в которой хочется жить, работать и инвестировать.
					</p>
					<p className='m-0 hidden text-xl leading-8 text-muted lg:block'>
						Три роли недвижимости: счастье владения (безопасность), сохранения
						капитала и увеличения стоимости актива. Она должна сохранять
						ценность, иметь потенциал и оставаться востребованной. Я помогаю
						выбирать недвижимость, в которой хочется жить, работать,
						инвестировать и быть уверенным в своём решении.
					</p>

					<div className='flex flex-col gap-2.5 lg:flex-row lg:gap-3'>
						<a
							href={PHONE_HREF}
							className='btn btn-secondary h-12 min-h-12 w-full rounded-full px-[22px] text-[15px] font-semibold lg:h-[54px] lg:min-h-[54px] lg:w-auto lg:px-7 lg:text-base'
						>
							<span className='lg:hidden'>Позвонить</span>
							<span className='hidden lg:inline'>{PHONE}</span>
						</a>
						<a
							href={TELEGRAM_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='btn btn-primary h-12 min-h-12 w-full rounded-full px-[22px] text-[15px] font-semibold lg:hidden'
						>
							Написать в Telegram
						</a>
						<a
							href={TELEGRAM_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='btn btn-outline border-secondary text-secondary hover:bg-secondary hover:text-secondary-content hidden h-[56px] min-h-[56px] rounded-full px-7 text-base font-semibold lg:inline-flex'
						>
							Telegram
						</a>
					</div>
				</div>

				<div className='relative order-1 w-full lg:order-2 lg:w-[560px] lg:shrink-0'>
					<Image
						src='/hero-mikhail.png'
						alt='Михаил Петров'
						width={560}
						height={660}
						priority
						className='aspect-[335/380] h-auto w-full rounded-[24px] object-cover lg:aspect-[560/660] lg:rounded-[32px]'
					/>
					<aside
						className='absolute -left-10 bottom-10 hidden items-center gap-3.5 rounded-[20px] bg-base-100 py-[18px] pl-[18px] pr-[22px] shadow-[0_12px_32px_rgba(0,0,0,0.1)] lg:flex'
						aria-label='Достижения'
					>
						<span
							className='size-11 shrink-0 rounded-full bg-primary'
							aria-hidden='true'
						/>
						<div className='flex flex-col gap-0.5'>
							<p className='m-0 font-[family-name:var(--font-manrope)] text-[15px] font-bold leading-5'>
								Топ-100 специалистов рынка по версии CRE
							</p>
							<p className='m-0 text-[13px] leading-4 text-muted'>
								Основатель Smart Estate Moscow
							</p>
						</div>
					</aside>
				</div>
			</div>
		</FadeIn>
	)
}
