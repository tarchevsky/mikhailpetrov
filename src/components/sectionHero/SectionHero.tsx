import Breadcrumbs from '@/components/breadcrumbs/Breadcrumbs'
import { UpdateMarker } from '@/components/updateMarker/UpdateMarker'
import {
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import Image from 'next/image'
import FadeIn from '../fadeIn/FadeIn'
import type { ISectionHeroProps } from './sectionHero.types'

export const SectionHero = ({
	breadcrumbs,
	tags,
	title,
	titleMobile,
	descriptionMobile,
	descriptionDesktop,
	badgeTitle,
	badgeSubtitle,
	imageSrc,
	imageAlt,
	updateBlockId
}: ISectionHeroProps) => {
	const mobileTitle = titleMobile ?? title

	return (
		<FadeIn tag='section' className='cont pb-10 pt-2 lg:pb-16 lg:pt-10'>
			<div className='flex flex-col gap-[18px] lg:flex-row lg:items-start lg:gap-16'>
				<div className='order-2 flex flex-1 flex-col gap-4 lg:order-1 lg:gap-6'>
					<Breadcrumbs items={breadcrumbs} />

					<ul
						className='m-0 flex list-none flex-wrap gap-2 p-0'
						aria-label='Теги'
					>
						{tags.desktop.map((tag, index) => (
							<li
								key={tag}
								className='rounded-full bg-base-200 px-3.5 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold lg:px-4 lg:py-2 lg:text-[13px]'
							>
								<span className='lg:hidden'>{tags.mobile[index]}</span>
								<span className='hidden lg:inline'>{tag}</span>
							</li>
						))}
					</ul>

					<div className='flex items-start gap-2 lg:max-w-[640px]'>
						<h1 className='m-0 font-[family-name:var(--font-manrope)] text-[34px] font-bold leading-10 tracking-[-1px] lg:text-[56px] lg:leading-[65px] lg:tracking-[-2px]'>
							<span className='lg:hidden'>{mobileTitle}</span>
							<span className='hidden lg:inline'>{title}</span>
						</h1>
						{updateBlockId ? (
							<UpdateMarker blockId={updateBlockId} className='mt-3' />
						) : null}
					</div>

					<p className='m-0 text-base leading-[24px] text-muted lg:hidden'>
						{descriptionMobile}
					</p>
					<p className='m-0 hidden max-w-[640px] text-xl leading-[30px] text-muted lg:block'>
						{descriptionDesktop}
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
							className='btn btn-primary h-12 min-h-12 w-full rounded-full px-[22px] text-[15px] font-semibold lg:h-[54px] lg:min-h-[54px] lg:w-auto lg:px-7 lg:text-base'
						>
							Написать в Telegram
						</a>
					</div>
				</div>

				<div className='relative order-1 w-full lg:order-2 lg:w-[560px] lg:shrink-0'>
					<Image
						src={imageSrc}
						alt={imageAlt}
						width={560}
						height={620}
						priority
						className='aspect-[335/360] h-auto w-full rounded-[24px] object-cover lg:aspect-[560/620] lg:rounded-[32px]'
					/>
					<aside
						className='absolute -left-8 bottom-8 hidden items-center gap-3.5 rounded-[20px] bg-base-100 py-[18px] pl-[18px] pr-[22px] shadow-[0_12px_32px_rgba(0,0,0,0.1)] lg:flex'
						aria-label='Достижения'
					>
						<span
							className='size-10 shrink-0 rounded-full bg-primary'
							aria-hidden='true'
						/>
						<div className='flex flex-col gap-0.5'>
							<p className='m-0 font-[family-name:var(--font-manrope)] text-[15px] font-bold leading-5'>
								{badgeTitle}
							</p>
							<p className='m-0 text-[13px] leading-4 text-muted'>
								{badgeSubtitle}
							</p>
						</div>
					</aside>
				</div>
			</div>
		</FadeIn>
	)
}
