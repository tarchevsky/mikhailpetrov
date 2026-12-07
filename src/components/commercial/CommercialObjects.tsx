import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'
import { COMMERCIAL_OBJECTS } from './commercial.data'

export const CommercialObjects = () => {
	return (
		<FadeIn tag='section' className='cont py-10 lg:py-16'>
			<div className='flex flex-col gap-4 lg:gap-8'>
				<div className='flex items-start gap-2'>
					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[34px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						С какими объектами работаю
					</h2>
					<UpdateMarker blockId='commercial-objects' className='mt-3' />
				</div>

				<ul className='m-0 flex list-none flex-col gap-3.5 p-0 lg:grid lg:grid-cols-4 lg:gap-5'>
					{COMMERCIAL_OBJECTS.map(item => (
						<li
							key={item.id}
							className='flex gap-3.5 rounded-[20px] bg-base-200 p-3.5 lg:flex-col lg:gap-3.5 lg:bg-transparent lg:p-0'
						>
							<div
								className='flex size-[88px] shrink-0 items-center justify-center rounded-2xl bg-[#d8cfc3] lg:aspect-[305/220] lg:h-auto lg:w-full lg:rounded-3xl'
								aria-hidden='true'
							>
								<span className='text-sm text-muted lg:text-[15px]'>
									<span className='lg:hidden'>Фото</span>
									<span className='hidden lg:inline'>Фото объекта</span>
								</span>
							</div>
							<div className='flex min-w-0 flex-col gap-1 lg:gap-1.5'>
								<h3 className='m-0 font-[family-name:var(--font-manrope)] text-[17px] font-bold leading-6 lg:text-xl lg:leading-[30px]'>
									{item.title}
								</h3>
								<p className='m-0 text-sm leading-5 text-muted lg:text-[15px] lg:leading-[19px]'>
									<span className='lg:hidden'>{item.descriptionMobile}</span>
									<span className='hidden lg:inline'>
										{item.descriptionDesktop}
									</span>
								</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</FadeIn>
	)
}
