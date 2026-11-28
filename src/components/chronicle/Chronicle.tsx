'use client'

import FadeIn from '@/components/fadeIn/FadeIn'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import {
	CHRONICLE_FILTERS,
	CHRONICLE_ITEMS,
	CHRONICLE_SECTION,
	ChronicleFilterEnum,
	type ChronicleFilterEnum as TChronicleFilter
} from './chronicle.data'

const filterBtnBase =
	'shrink-0 rounded-full font-[family-name:var(--font-manrope)] font-semibold transition-colors'

const filterBtnActive = `${filterBtnBase} bg-secondary text-secondary-content px-3.5 py-2 text-[13px] lg:px-[18px] lg:py-2.5 lg:text-[15px]`

const filterBtnIdle = `${filterBtnBase} border-[1.5px] border-[#e4ddd3] bg-base-100 text-base-content px-3.5 py-2 text-[13px] lg:px-[18px] lg:py-2.5 lg:text-[15px]`

const getInitialVisible = () => {
	if (typeof window === 'undefined') {
		return CHRONICLE_SECTION.initialVisibleMobile
	}
	return window.matchMedia('(min-width: 1024px)').matches
		? CHRONICLE_SECTION.initialVisibleDesktop
		: CHRONICLE_SECTION.initialVisibleMobile
}

export const Chronicle = () => {
	const [activeFilter, setActiveFilter] = useState<TChronicleFilter>(
		ChronicleFilterEnum.All
	)
	const [visibleCount, setVisibleCount] = useState<number>(
		CHRONICLE_SECTION.initialVisibleMobile
	)

	useEffect(() => {
		const mq = window.matchMedia('(min-width: 1024px)')
		const sync = () => {
			setVisibleCount(
				mq.matches
					? CHRONICLE_SECTION.initialVisibleDesktop
					: CHRONICLE_SECTION.initialVisibleMobile
			)
		}
		sync()
		mq.addEventListener('change', sync)
		return () => mq.removeEventListener('change', sync)
	}, [])

	const filteredItems = useMemo(() => {
		if (activeFilter === ChronicleFilterEnum.All) return CHRONICLE_ITEMS
		return CHRONICLE_ITEMS.filter(item => item.category === activeFilter)
	}, [activeFilter])

	const visibleItems = filteredItems.slice(0, visibleCount)
	const hasMore = visibleCount < filteredItems.length

	const onFilterChange = (filterId: TChronicleFilter) => {
		setActiveFilter(filterId)
		setVisibleCount(getInitialVisible())
	}

	const onShowMore = () => {
		setVisibleCount(prev => prev + CHRONICLE_SECTION.initialVisibleMobile)
	}

	return (
		<FadeIn tag='section' className='py-10 lg:py-20'>
			<div className='flex flex-col gap-4 lg:gap-8'>
				<header className='cont flex flex-col gap-1.5 lg:gap-3'>
					<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[32px] font-bold leading-[38px] tracking-[-0.5px] lg:text-5xl lg:leading-[56px] lg:tracking-[-1px]'>
						{CHRONICLE_SECTION.title}
					</h2>
					<p className='m-0 text-[15px] leading-[1.4] text-muted lg:hidden'>
						{CHRONICLE_SECTION.subtitleMobile}
					</p>
					<p className='m-0 hidden text-lg leading-[1.4] text-muted lg:block'>
						{CHRONICLE_SECTION.subtitleDesktop}
					</p>
				</header>

				<div
					className='overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
					role='toolbar'
					aria-label='Фильтры хроники'
				>
					<div className='cont flex w-max gap-2 lg:w-auto lg:flex-wrap'>
						{CHRONICLE_FILTERS.map(filter => {
							const isActive = activeFilter === filter.id
							const visibility = filter.showOnMobile
								? 'inline-flex'
								: 'hidden lg:inline-flex'
							return (
								<button
									key={filter.id}
									type='button'
									onClick={() => onFilterChange(filter.id)}
									aria-pressed={isActive}
									className={`${visibility} ${isActive ? filterBtnActive : filterBtnIdle}`}
								>
									{filter.label}
								</button>
							)
						})}
					</div>
				</div>

				<ul className='cont m-0 grid list-none grid-cols-2 gap-2.5 p-0 lg:grid-cols-4 lg:gap-4'>
					{visibleItems.map(item => (
						<li key={item.id}>
							<figure className='m-0 flex flex-col gap-2.5'>
								<div className='overflow-hidden rounded-2xl lg:rounded-[20px]'>
									<Image
										src={item.src}
										alt={item.alt}
										width={616}
										height={480}
										className='aspect-square size-full object-cover lg:aspect-[308/240]'
										sizes='(max-width: 1023px) 50vw, 25vw'
									/>
								</div>
								<figcaption className='hidden text-sm leading-none text-muted lg:block'>
									{item.caption}
								</figcaption>
							</figure>
						</li>
					))}
				</ul>

				{hasMore ? (
					<div className='cont flex justify-center'>
						<button
							type='button'
							onClick={onShowMore}
							className='h-11 w-full rounded-full bg-base-200 px-[22px] font-[family-name:var(--font-manrope)] text-[15px] font-semibold text-base-content lg:w-auto'
						>
							{CHRONICLE_SECTION.showMoreLabel}
						</button>
					</div>
				) : null}
			</div>
		</FadeIn>
	)
}
