import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'
import { TELEGRAM_FEED_SECTION, TELEGRAM_POSTS } from './telegramFeed.data'

export const TelegramFeed = () => {
	const {
		title,
		subtitleDesktop,
		subtitleMobile,
		ctaLabel,
		ctaHref,
		avatar,
		label,
		readLabel
	} = TELEGRAM_FEED_SECTION

	return (
		<FadeIn tag='section' className='bg-base-200 py-12 lg:py-20'>
			<div className='cont flex flex-col gap-3.5 lg:gap-8'>
				<header className='flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-5'>
					<div className='hidden shrink-0 lg:block'>
						<Image
							src={avatar.src}
							alt={avatar.alt}
							width={64}
							height={64}
							className='size-16 rounded-full object-cover'
						/>
					</div>

					<div className='flex min-w-0 flex-1 flex-col gap-1'>
						<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px]'>
							{title}
						</h2>
						<p className='m-0 text-[15px] leading-[1.2] text-muted lg:text-base'>
							<span className='lg:hidden'>{subtitleMobile}</span>
							<span className='hidden lg:inline'>{subtitleDesktop}</span>
						</p>
					</div>

					<Link
						href={ctaHref}
						target='_blank'
						rel='noopener noreferrer'
						className='hidden h-[54px] min-h-[54px] items-center justify-center rounded-full bg-secondary px-7 font-[family-name:var(--font-manrope)] text-base font-semibold text-secondary-content transition-opacity hover:opacity-90 lg:inline-flex'
					>
						{ctaLabel}
					</Link>
				</header>

				<ul className='m-0 flex list-none flex-col gap-3.5 p-0 lg:grid lg:grid-cols-3 lg:gap-5'>
					{TELEGRAM_POSTS.map(post => (
						<li
							key={post.id}
							className={
								post.showOnMobile
									? 'flex flex-col gap-2 rounded-[20px] bg-base-100 p-5 lg:gap-3.5 lg:rounded-3xl lg:p-7'
									: 'hidden flex-col gap-3.5 rounded-3xl bg-base-100 p-7 lg:flex'
							}
						>
							<span className='text-xs font-medium text-primary lg:text-[13px]'>
								{label}
							</span>
							<h3 className='m-0 font-[family-name:var(--font-manrope)] text-[19px] font-bold leading-[25px] lg:text-[22px] lg:leading-7'>
								{post.title}
							</h3>
							<p className='m-0 text-sm leading-[21px] text-muted lg:hidden'>
								{post.descriptionMobile}
							</p>
							<p className='m-0 hidden text-[15px] leading-6 text-muted lg:block'>
								{post.descriptionDesktop}
							</p>
							<Link
								href={post.href}
								target='_blank'
								rel='noopener noreferrer'
								className='mt-auto hidden font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-base-content transition-opacity hover:opacity-70 lg:inline-flex'
							>
								{readLabel}
							</Link>
						</li>
					))}
				</ul>

				<Link
					href={ctaHref}
					target='_blank'
					rel='noopener noreferrer'
					className='inline-flex h-12 min-h-12 w-full items-center justify-center rounded-full bg-secondary font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-secondary-content transition-opacity hover:opacity-90 lg:hidden'
				>
					{ctaLabel}
				</Link>
			</div>
		</FadeIn>
	)
}
