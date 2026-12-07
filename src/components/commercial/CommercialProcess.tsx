import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'
import {
	COMMERCIAL_PROCESS_INTRO,
	COMMERCIAL_STEPS
} from './commercial.data'

export const CommercialProcess = () => {
	return (
		<FadeIn tag='section' className='bg-base-200 py-10 lg:py-16'>
			<div className='cont flex flex-col gap-3 lg:gap-10'>
				<div className='flex items-start gap-2'>
					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[34px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						{COMMERCIAL_PROCESS_INTRO.title}
					</h2>
					<UpdateMarker blockId='commercial-process' className='mt-3' />
				</div>

				<ol className='m-0 flex list-none flex-col gap-3 p-0 lg:grid lg:grid-cols-3 lg:gap-5'>
					{COMMERCIAL_STEPS.map(step => (
						<li
							key={step.id}
							className='flex gap-4 rounded-[20px] bg-base-100 px-4 py-5 lg:flex-col lg:gap-3 lg:rounded-3xl lg:p-6'
						>
							<span
								className='shrink-0 font-[family-name:var(--font-manrope)] text-xl font-bold text-primary lg:text-[28px]'
								aria-hidden='true'
							>
								{step.number}
							</span>
							<div className='flex min-w-0 flex-col gap-1'>
								<h3 className='m-0 font-[family-name:var(--font-manrope)] text-lg font-bold lg:text-[22px]'>
									{step.title}
								</h3>
								<p className='m-0 text-sm leading-5 text-muted lg:text-[15px] lg:leading-[23px]'>
									<span className='lg:hidden'>{step.descriptionMobile}</span>
									<span className='hidden lg:inline'>
										{step.descriptionDesktop}
									</span>
								</p>
							</div>
						</li>
					))}
				</ol>

				<p className='m-0 text-sm leading-5 text-muted lg:text-base lg:leading-6'>
					{COMMERCIAL_PROCESS_INTRO.note}
				</p>
			</div>
		</FadeIn>
	)
}
