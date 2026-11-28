import FadeIn from '../fadeIn/FadeIn'
import { TRUST_FACTS, TRUST_RANKING } from './trust.data'

export const Trust = () => {
	return (
		<FadeIn tag='section' className='cont py-10 lg:py-20'>
			<div className='flex flex-col gap-4 lg:gap-10'>
				<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[30px] font-bold leading-none tracking-[-0.5px] lg:text-5xl lg:tracking-[-1px]'>
					Почему мне доверяют
				</h2>

				<div className='flex flex-col gap-4 lg:flex-row lg:gap-5'>
					<article className='flex flex-col gap-2.5 rounded-[24px] bg-base-200 px-6 py-7 lg:w-[620px] lg:shrink-0 lg:gap-4 lg:rounded-[32px] lg:p-12'>
						<div className='flex items-center gap-3'>
							<span className='inline-flex items-center justify-center rounded-full bg-secondary px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-secondary-content lg:px-4 lg:py-2 lg:text-[15px]'>
								{TRUST_RANKING.badge}
							</span>
							<span className='hidden text-[15px] text-muted lg:inline'>
								{TRUST_RANKING.badgeLabel}
							</span>
						</div>

						<p className='m-0 font-[family-name:var(--font-manrope)] text-[72px] font-extrabold leading-none text-primary lg:text-[120px]'>
							{TRUST_RANKING.value}
						</p>

						<p className='m-0 max-w-[287px] font-[family-name:var(--font-manrope)] text-xl font-bold leading-[1.25] lg:max-w-[520px] lg:text-[28px]'>
							{TRUST_RANKING.description}
						</p>

						<p className='m-0 text-xs text-muted-light lg:text-[13px]'>
							<span className='lg:hidden'>{TRUST_RANKING.noteMobile}</span>
							<span className='hidden lg:inline'>
								{TRUST_RANKING.noteDesktop}
							</span>
						</p>
					</article>

					<ul className='m-0 flex list-none flex-col gap-4 p-0 lg:flex-1 lg:gap-5'>
						{TRUST_FACTS.map(fact => (
							<li
								key={fact.id}
								className='flex gap-3.5 rounded-[20px] border-[1.5px] border-[#e4ddd3] px-[18px] py-[18px] lg:gap-6 lg:rounded-3xl lg:px-8 lg:py-7'
							>
								<span
									className='shrink-0 font-[family-name:var(--font-manrope)] text-xl font-bold text-primary lg:text-[28px]'
									aria-hidden='true'
								>
									{fact.number}
								</span>
								<div className='flex min-w-0 flex-col gap-1 lg:gap-1.5'>
									<h3 className='m-0 font-[family-name:var(--font-manrope)] text-[17px] font-bold lg:text-[22px]'>
										<span className='lg:hidden'>{fact.titleMobile}</span>
										<span className='hidden lg:inline'>
											{fact.titleDesktop}
										</span>
									</h3>
									<p className='m-0 text-sm text-muted lg:text-base lg:leading-6'>
										<span className='lg:hidden'>{fact.descriptionMobile}</span>
										<span className='hidden lg:inline'>
											{fact.descriptionDesktop}
										</span>
									</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</FadeIn>
	)
}
