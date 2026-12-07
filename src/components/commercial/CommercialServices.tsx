import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'
import {
	COMMERCIAL_SERVICES,
	COMMERCIAL_SERVICES_INTRO
} from './commercial.data'

export const CommercialServices = () => {
	return (
		<FadeIn tag='section' className='cont py-10 lg:py-16'>
			<div className='flex flex-col gap-3 lg:gap-8'>
				<header className='flex flex-col gap-3 lg:gap-4'>
					<div className='flex items-start gap-2'>
						<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[34px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
							{COMMERCIAL_SERVICES_INTRO.title}
						</h2>
						<UpdateMarker blockId='commercial-services' className='mt-3' />
					</div>
					<p className='m-0 max-w-4xl text-sm leading-5 text-muted lg:hidden'>
						{COMMERCIAL_SERVICES_INTRO.descriptionMobile}
					</p>
					<p className='m-0 hidden max-w-4xl text-lg leading-7 text-muted lg:block'>
						{COMMERCIAL_SERVICES_INTRO.descriptionDesktop}
					</p>
				</header>

				<ul className='m-0 grid list-none grid-cols-1 gap-3.5 p-0 lg:grid-cols-3 lg:gap-5'>
					{COMMERCIAL_SERVICES.map(item => (
						<li
							key={item.id}
							className='flex gap-3.5 lg:flex-col lg:gap-3.5 lg:rounded-3xl lg:bg-base-200 lg:p-8'
						>
							<span
								className='flex size-9 shrink-0 items-center justify-center rounded-full bg-base-200 font-[family-name:var(--font-manrope)] text-[15px] font-bold lg:size-12 lg:bg-base-100 lg:text-lg'
								aria-hidden='true'
							>
								{item.number}
							</span>
							<div className='flex min-w-0 flex-col gap-1 lg:gap-3.5'>
								<h3 className='m-0 font-[family-name:var(--font-manrope)] text-lg font-bold leading-6 lg:text-2xl lg:leading-8'>
									{item.title}
								</h3>
								<p className='m-0 text-sm leading-5 text-muted lg:hidden'>
									{item.descriptionMobile}
								</p>
								<p className='m-0 hidden text-base leading-6 text-muted lg:block'>
									{item.descriptionDesktop}
								</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</FadeIn>
	)
}
