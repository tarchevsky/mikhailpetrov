import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'
import { MEETINGS_TEASER } from './meetingsTeaser.data'

export const MeetingsTeaser = () => {
	const {
		badge,
		titleDesktop,
		titleMobile,
		descriptionDesktop,
		descriptionMobile,
		ctaLabel,
		href,
		image
	} = MEETINGS_TEASER

	return (
		<FadeIn tag='section' className='cont py-4 lg:py-10'>
			<article className='flex flex-col overflow-hidden rounded-[24px] bg-primary lg:flex-row lg:rounded-[32px]'>
				<figure className='relative m-0 aspect-[335/300] w-full shrink-0 overflow-hidden lg:order-2 lg:aspect-auto lg:w-[480px] lg:self-stretch'>
					<Image
						src={image.src}
						alt={image.alt}
						fill
						className='object-cover'
						sizes='(max-width: 1023px) 100vw, 480px'
					/>
				</figure>

				<div className='flex flex-1 flex-col gap-4 px-6 py-6 lg:order-1 lg:justify-center lg:gap-6 lg:px-16 lg:py-16'>
					<span className='hidden w-fit rounded-full bg-base-100 px-4 py-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-primary lg:inline-flex'>
						{badge}
					</span>

					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px] text-primary-content lg:max-w-[672px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						<span className='lg:hidden'>{titleMobile}</span>
						<span className='hidden lg:inline'>{titleDesktop}</span>
					</h2>

					<p className='m-0 text-[15px] leading-[23px] text-[#fff1ea] lg:hidden'>
						{descriptionMobile}
					</p>
					<p className='m-0 hidden max-w-[672px] text-lg leading-[29px] text-[#fff1ea] lg:block'>
						{descriptionDesktop}
					</p>

					<Link
						href={href}
						className='inline-flex h-12 min-h-12 w-fit items-center justify-center rounded-full bg-base-100 px-[22px] font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-base-content transition-opacity hover:opacity-90 lg:h-[54px] lg:min-h-[54px] lg:px-7 lg:text-base'
					>
						{ctaLabel}
					</Link>
				</div>
			</article>
		</FadeIn>
	)
}
