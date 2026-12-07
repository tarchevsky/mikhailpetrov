'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { formatUpdateDate } from '@/utils/siteUpdate.util'
import { UpdateMaterialDisclosure } from './UpdateMaterialDisclosure'
import {
	SITE_UPDATES,
	UPDATE_FILTERS,
	UPDATE_KIND_LABEL
} from './updates.data'
import { UpdateFilter, type TUpdateFilter } from './updates.types'

const filterBtnBase =
	'shrink-0 rounded-full font-[family-name:var(--font-manrope)] font-semibold transition-colors'

const filterBtnActive = `${filterBtnBase} bg-secondary text-secondary-content px-3.5 py-2 text-[13px] lg:px-[18px] lg:py-2.5 lg:text-[15px]`

const filterBtnIdle = `${filterBtnBase} border-[1.5px] border-[#e4ddd3] bg-base-100 text-base-content px-3.5 py-2 text-[13px] lg:px-[18px] lg:py-2.5 lg:text-[15px]`

export const UpdatesList = () => {
	const [activeFilter, setActiveFilter] = useState<TUpdateFilter>(
		UpdateFilter.All
	)

	const filteredUpdates = useMemo(() => {
		if (activeFilter === UpdateFilter.All) return SITE_UPDATES
		return SITE_UPDATES.filter(update => update.kind === activeFilter)
	}, [activeFilter])

	return (
		<div className='flex flex-col gap-6'>
			<div
				className='overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
				role='toolbar'
				aria-label='Фильтры обновлений'
			>
				<div className='flex w-max gap-2 lg:w-auto lg:flex-wrap'>
					{UPDATE_FILTERS.map(filter => {
						const isActive = activeFilter === filter.id
						return (
							<button
								key={filter.id}
								type='button'
								onClick={() => setActiveFilter(filter.id)}
								aria-pressed={isActive}
								className={isActive ? filterBtnActive : filterBtnIdle}
							>
								{filter.label}
							</button>
						)
					})}
				</div>
			</div>

			{filteredUpdates.length === 0 ? (
				<p className='m-0 text-muted'>По этому фильтру записей пока нет.</p>
			) : (
				<ul className='m-0 flex list-none flex-col gap-4 p-0'>
					{filteredUpdates.map(update => (
						<li key={update.id} className='flex flex-col gap-1'>
							<p className='m-0 text-sm text-muted'>
								{formatUpdateDate(update.date)}
							</p>
							<p className='m-0'>
								<span>{UPDATE_KIND_LABEL[update.kind]}</span>
								{' · '}
								<Link href={update.pageHref}>{update.page}</Link>
								{' · '}
								<span>{update.block}</span>
							</p>
							<UpdateMaterialDisclosure updateId={update.id} />
						</li>
					))}
				</ul>
			)}
		</div>
	)
}
