import Image from 'next/image'
import FadeIn from '../fadeIn/FadeIn'
import { CLIENT_LOGOS, CLIENTS_SECTION } from './clients.data'

export const Clients = () => {
	return (
		<FadeIn tag='section' className='cont pt-12 pb-8 lg:pt-20 lg:pb-10'>
			<div className='flex flex-col gap-4 lg:gap-8'>
				<header className='flex items-center justify-between gap-6 lg:gap-10'>
					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						{CLIENTS_SECTION.title}
					</h2>

					<div className='hidden items-center gap-4 lg:flex'>
						<Image
							src={CLIENTS_SECTION.smartEstateLogo.src}
							alt={CLIENTS_SECTION.smartEstateLogo.alt}
							width={CLIENTS_SECTION.smartEstateLogo.width}
							height={CLIENTS_SECTION.smartEstateLogo.height}
							className='h-14 w-[90px] object-contain'
						/>
						<p className='m-0 whitespace-pre-line font-[family-name:var(--font-manrope)] text-sm font-semibold leading-5 text-muted'>
							{CLIENTS_SECTION.founderLabel}
						</p>
					</div>
				</header>

				<ul className='m-0 grid list-none grid-cols-3 gap-2.5 p-0 lg:grid-cols-9 lg:gap-4'>
					{CLIENT_LOGOS.map(logo => (
						<li
							key={logo.id}
							className={
								logo.showOnMobile
									? 'aspect-square overflow-hidden rounded-2xl lg:rounded-[20px]'
									: 'hidden aspect-square overflow-hidden rounded-[20px] lg:block'
							}
						>
							<Image
								src={logo.src}
								alt={logo.alt}
								width={124}
								height={124}
								className='size-full object-cover'
							/>
						</li>
					))}
				</ul>
			</div>
		</FadeIn>
	)
}
