import Link from 'next/link'
import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'
import {
	RESIDENTIAL_PAGE_HREF,
	RESIDENTIAL_SERVICES,
	RESIDENTIAL_TEASER
} from './residential.data'

export const Residential = () => {
	return (
		<FadeIn tag='section' className='cont py-6 lg:pb-20 lg:pt-10'>
			<article className='flex flex-col gap-4 overflow-hidden rounded-[24px] bg-base-200 p-3 pb-6 lg:flex-row lg:gap-0 lg:rounded-[32px] lg:p-0'>
				<figure
					className='flex aspect-[311/200] w-full shrink-0 items-center justify-center rounded-[20px] bg-[#d8cfc3] lg:order-2 lg:aspect-auto lg:w-[500px] lg:self-stretch lg:rounded-none lg:rounded-r-[32px]'
					aria-label='Фото жилого объекта'
				>
					<span className='text-[13px] text-muted lg:text-sm' aria-hidden='true'>
						Фото жилого объекта
					</span>
				</figure>

				<div className='flex flex-1 flex-col gap-3.5 px-2 lg:order-1 lg:gap-6 lg:px-16 lg:py-16'>
					<span className='w-fit rounded-full bg-base-100 px-3 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold lg:px-4 lg:py-2 lg:text-sm'>
						Жилая недвижимость
					</span>

					<div className='flex items-start gap-2 lg:max-w-[640px]'>
						<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[26px] font-bold leading-[1.18] lg:text-[44px] lg:leading-[1.15]'>
							<span className='lg:hidden'>{RESIDENTIAL_TEASER.titleMobile}</span>
							<span className='hidden lg:inline'>{RESIDENTIAL_TEASER.title}</span>
						</h2>
						<UpdateMarker blockId='home-residential' className='mt-2' />
					</div>

					<p className='m-0 text-[15px] leading-[1.5] text-muted lg:hidden'>
						{RESIDENTIAL_TEASER.descriptionMobile}
					</p>
					<p className='m-0 hidden text-lg leading-[1.5] text-muted lg:block lg:max-w-[640px]'>
						{RESIDENTIAL_TEASER.descriptionDesktop}
					</p>

					<ul className='m-0 flex list-none flex-col gap-3.5 p-0 lg:max-w-[652px] lg:flex-row lg:flex-wrap lg:gap-3'>
						{RESIDENTIAL_SERVICES.map(service => (
							<li
								key={service.id}
								className='rounded-2xl bg-base-100 px-4 py-3.5 lg:h-[100px] lg:w-[calc(50%-6px)] lg:rounded-[20px] lg:p-5'
							>
								<h3 className='m-0 font-[family-name:var(--font-manrope)] text-base font-bold lg:text-lg'>
									{service.title}
								</h3>
								<p className='m-0 mt-1 text-sm text-muted lg:mt-1.5 lg:text-[15px]'>
									<span className='lg:hidden'>{service.descriptionMobile}</span>
									<span className='hidden lg:inline'>
										{service.descriptionDesktop}
									</span>
								</p>
							</li>
						))}
					</ul>

					<Link
						href={RESIDENTIAL_PAGE_HREF}
						className='btn btn-secondary h-11 min-h-11 w-full rounded-full px-[22px] font-[family-name:var(--font-manrope)] text-[15px] font-semibold lg:h-[46px] lg:min-h-[46px] lg:w-fit lg:text-base'
					>
						<span className='lg:hidden'>Всё о жилой →</span>
						<span className='hidden lg:inline'>Всё о жилой недвижимости →</span>
					</Link>
				</div>
			</article>
		</FadeIn>
	)
}
