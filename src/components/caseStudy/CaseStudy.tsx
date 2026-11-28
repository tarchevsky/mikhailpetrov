'use client'

import 'swiper/css'

import FadeIn from '@/components/fadeIn/FadeIn'
import { useCallback, useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { CaseStudyCard } from './CaseStudyCard'
import { CASE_STUDIES, CASE_STUDY_SECTION } from './caseStudy.data'

const hasSlider = CASE_STUDIES.length > 1

export const CaseStudy = () => {
	const swiperRef = useRef<SwiperType | null>(null)
	const [activeIndex, setActiveIndex] = useState(0)
	const [expandedId, setExpandedId] = useState<string | null>(null)

	const total = CASE_STUDIES.length
	const counter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
	const canPrev = activeIndex > 0
	const canNext = activeIndex < total - 1

	const onSlideChange = useCallback((swiper: SwiperType) => {
		setActiveIndex(swiper.activeIndex)
		setExpandedId(null)
	}, [])

	const goPrev = () => {
		if (canPrev) swiperRef.current?.slidePrev()
	}

	const goNext = () => {
		if (canNext) swiperRef.current?.slideNext()
	}

	const toggleExpand = (id: string) => {
		setExpandedId(prev => (prev === id ? null : id))
	}

	return (
		<FadeIn tag='section' className='py-14 lg:py-20'>
			<div className='cont flex flex-col gap-6 lg:gap-10'>
				<header className='flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-10'>
					<div className='flex max-w-[576px] flex-col gap-2 lg:gap-3'>
						<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[30px] font-bold leading-none tracking-[-0.5px] lg:text-5xl lg:tracking-[-1px]'>
							{CASE_STUDY_SECTION.title}
						</h2>
						<p className='m-0 text-[15px] leading-[1.5] text-muted lg:text-lg'>
							{CASE_STUDY_SECTION.subtitle}
						</p>
					</div>

					{hasSlider ? (
						<div className='hidden items-center gap-3 lg:flex'>
							<span
								className='font-[family-name:var(--font-manrope)] text-lg font-semibold'
								aria-live='polite'
							>
								{counter}
							</span>
							<button
								type='button'
								onClick={goPrev}
								disabled={!canPrev}
								aria-label='Предыдущий кейс'
								className='flex size-14 items-center justify-center rounded-full border-[1.5px] border-[#e4ddd3] bg-base-100 font-[family-name:var(--font-manrope)] text-xl font-bold disabled:opacity-40'
							>
								←
							</button>
							<button
								type='button'
								onClick={goNext}
								disabled={!canNext}
								aria-label='Следующий кейс'
								className='flex size-14 items-center justify-center rounded-full border-[1.5px] border-[#e4ddd3] bg-base-100 font-[family-name:var(--font-manrope)] text-xl font-bold disabled:opacity-40'
							>
								→
							</button>
						</div>
					) : null}
				</header>

				{hasSlider ? (
					<>
						<Swiper
							className='w-full !overflow-visible'
							spaceBetween={16}
							slidesPerView={1.08}
							breakpoints={{
								1024: {
									slidesPerView: 1.06,
									spaceBetween: 20
								}
							}}
							onSwiper={swiper => {
								swiperRef.current = swiper
							}}
							onSlideChange={onSlideChange}
						>
							{CASE_STUDIES.map(item => (
								<SwiperSlide key={item.id} className='!h-auto'>
									<CaseStudyCard
										item={item}
										expanded={expandedId === item.id}
										onToggle={() => toggleExpand(item.id)}
									/>
								</SwiperSlide>
							))}
						</Swiper>

						<div className='flex items-center justify-center gap-3 lg:hidden'>
							<div className='flex items-center gap-2' role='tablist' aria-label='Кейсы'>
								{CASE_STUDIES.map((item, index) => (
									<button
										key={item.id}
										type='button'
										role='tab'
										aria-selected={index === activeIndex}
										aria-label={`Кейс ${index + 1}`}
										onClick={() => swiperRef.current?.slideTo(index)}
										className={
											index === activeIndex
												? 'size-2.5 rounded-full bg-primary'
												: 'size-2 rounded-full bg-[#e4ddd3]'
										}
									/>
								))}
							</div>
							<span
								className='font-[family-name:var(--font-manrope)] text-sm font-semibold'
								aria-live='polite'
							>
								{counter}
							</span>
						</div>
					</>
				) : (
					<CaseStudyCard
						item={CASE_STUDIES[0]}
						expanded={expandedId === CASE_STUDIES[0].id}
						onToggle={() => toggleExpand(CASE_STUDIES[0].id)}
					/>
				)}
			</div>
		</FadeIn>
	)
}
