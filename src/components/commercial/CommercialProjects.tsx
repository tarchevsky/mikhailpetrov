'use client'

import { useState } from 'react'
import FadeIn from '../fadeIn/FadeIn'
import {
	COMMERCIAL_PROJECTS,
	COMMERCIAL_PROJECTS_NOTE
} from './commercialProjects.data'

export const CommercialProjects = () => {
	const [showAll, setShowAll] = useState(false)
	const mobileProjects = COMMERCIAL_PROJECTS.filter(item => item.showOnMobile)
	const hiddenCount = COMMERCIAL_PROJECTS.length - mobileProjects.length

	return (
		<FadeIn tag='section' className='cont py-10 lg:py-16'>
			<div className='flex flex-col gap-4 lg:gap-8'>
				<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[34px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
					Проекты
				</h2>

				<ul className='m-0 grid list-none grid-cols-1 gap-4 p-0 lg:hidden'>
					{(showAll ? COMMERCIAL_PROJECTS : mobileProjects).map(item => (
						<li key={item.id} className='flex flex-col gap-2.5'>
							<div
								className='flex aspect-[335/200] items-center justify-center rounded-[20px] bg-[#d8cfc3]'
								aria-hidden='true'
							>
								<span className='text-sm text-muted'>Фото объекта</span>
							</div>
							<span className='w-fit rounded-full bg-base-200 px-3 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold'>
								{item.tag}
							</span>
							<h3 className='m-0 font-[family-name:var(--font-manrope)] text-lg font-bold'>
								{item.title}
							</h3>
						</li>
					))}
				</ul>

				{!showAll && hiddenCount > 0 ? (
					<button
						type='button'
						onClick={() => setShowAll(true)}
						className='btn h-[47px] min-h-[47px] w-full rounded-full border-[1.5px] border-[#e4ddd3] bg-base-100 px-5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold lg:hidden'
					>
						Все проекты →
					</button>
				) : null}

				<ul className='m-0 hidden list-none grid-cols-3 gap-5 p-0 lg:grid'>
					{COMMERCIAL_PROJECTS.map(item => (
						<li key={item.id} className='flex flex-col gap-3'>
							<div
								className='flex aspect-[413/280] items-center justify-center rounded-3xl bg-[#d8cfc3]'
								aria-hidden='true'
							>
								<span className='text-[15px] text-muted'>Фото объекта</span>
							</div>
							<span className='w-fit rounded-full bg-base-200 px-3.5 py-1.5 font-[family-name:var(--font-manrope)] text-sm font-semibold'>
								{item.tag}
							</span>
							<h3 className='m-0 font-[family-name:var(--font-manrope)] text-xl font-bold'>
								{item.title}
							</h3>
						</li>
					))}
				</ul>

				<p className='m-0 text-sm text-muted-light'>
					<span className='lg:hidden'>{COMMERCIAL_PROJECTS_NOTE.mobile}</span>
					<span className='hidden lg:inline'>
						{COMMERCIAL_PROJECTS_NOTE.desktop}
					</span>
				</p>
			</div>
		</FadeIn>
	)
}
