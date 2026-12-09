'use client'

import { useId, useState } from 'react'
import FadeIn from '../fadeIn/FadeIn'
import { COMMERCIAL_FAQ } from './commercialProjects.data'

export const CommercialFaq = () => {
	const baseId = useId()
	const [openId, setOpenId] = useState<string | null>(
		COMMERCIAL_FAQ[0]?.id ?? null
	)

	return (
		<FadeIn tag='section' className='cont py-10 lg:py-16'>
			<div className='flex flex-col gap-4 lg:gap-8'>
				<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[34px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
					Вопросы и ответы
				</h2>

				<ul className='m-0 flex list-none flex-col gap-2.5 p-0 lg:gap-3'>
					{COMMERCIAL_FAQ.map(item => {
						const isOpen = openId === item.id
						const panelId = `${baseId}-${item.id}-panel`
						const buttonId = `${baseId}-${item.id}-button`

						return (
							<li key={item.id}>
								<div
									className={
										isOpen
											? 'rounded-[20px] bg-base-200 px-4 py-4 lg:rounded-3xl lg:px-8 lg:py-6'
											: 'rounded-[20px] border-[1.5px] border-[#e4ddd3] px-4 py-4 lg:rounded-3xl lg:px-8 lg:py-6'
									}
								>
									<button
										type='button'
										id={buttonId}
										aria-expanded={isOpen}
										aria-controls={panelId}
										onClick={() =>
											setOpenId(prev => (prev === item.id ? null : item.id))
										}
										className='flex w-full items-start justify-between gap-3 text-left lg:gap-4'
									>
										<span className='font-[family-name:var(--font-manrope)] text-[17px] font-bold leading-6 lg:text-xl lg:leading-[30px]'>
											<span className='lg:hidden'>
												{item.questionMobile ?? item.question}
											</span>
											<span className='hidden lg:inline'>{item.question}</span>
										</span>
										<span
											className='shrink-0 font-[family-name:var(--font-manrope)] text-xl font-bold text-primary'
											aria-hidden='true'
										>
											{isOpen ? '−' : '+'}
										</span>
									</button>

									{isOpen ? (
										<p
											id={panelId}
											role='region'
											aria-labelledby={buttonId}
											className='m-0 mt-2.5 max-w-[1100px] pr-8 text-sm leading-[21px] text-muted lg:mt-3 lg:text-base lg:leading-[26px]'
										>
											<span className='lg:hidden'>{item.answerMobile}</span>
											<span className='hidden lg:inline'>
												{item.answerDesktop}
											</span>
										</p>
									) : null}
								</div>
							</li>
						)
					})}
				</ul>
			</div>
		</FadeIn>
	)
}
