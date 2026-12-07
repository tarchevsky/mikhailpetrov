import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'
import { COMMERCIAL_STATS } from './commercial.data'

export const CommercialStats = () => {
	return (
		<FadeIn tag='section' className='cont relative pb-10 lg:pb-12'>
			<UpdateMarker
				blockId='commercial-stats'
				className='absolute right-4 top-2 z-10 lg:right-6 lg:top-3'
			/>
			<ul
				aria-label='Коротко о коммерческой практике'
				className='m-0 grid list-none grid-cols-2 gap-4 rounded-[24px] bg-base-200 px-5 py-6 lg:grid-cols-4 lg:gap-6 lg:rounded-[32px] lg:px-10 lg:py-9'
			>
				{COMMERCIAL_STATS.map(stat => (
					<li key={stat.id} className='flex flex-col gap-0.5 lg:gap-1'>
						<p
							className={
								stat.valueAccent
									? 'm-0 font-[family-name:var(--font-manrope)] text-[28px] font-extrabold leading-none text-primary lg:text-[40px]'
									: 'm-0 font-[family-name:var(--font-manrope)] text-[28px] font-extrabold leading-none lg:text-[40px]'
							}
						>
							{stat.value}
						</p>
						<p className='m-0 text-sm leading-5 text-muted lg:text-base lg:leading-6'>
							<span className='lg:hidden'>{stat.labelMobile}</span>
							<span className='hidden lg:inline'>{stat.labelDesktop}</span>
						</p>
					</li>
				))}
			</ul>
		</FadeIn>
	)
}
