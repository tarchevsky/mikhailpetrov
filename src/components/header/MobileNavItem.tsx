'use client'

import type { MenuItem } from '@/types'
import { normalizePath } from '@/utils/path.util'
import cn from 'clsx'
import Link from 'next/link'
import { useEffect, useState } from 'react'

interface IMobileNavItemProps {
	item: MenuItem
	pathname: string
	highlighting: boolean
	onNavigate: () => void
}

const isPathActive = (item: MenuItem, currentPath: string) => {
	if (normalizePath(item.path) === currentPath) return true
	return (
		item.children?.some(child => normalizePath(child.path) === currentPath) ??
		false
	)
}

const pillClass = (active: boolean) =>
	cn(
		'flex min-h-14 w-full items-center rounded-full px-6 font-[family-name:var(--font-manrope)] text-[17px] font-semibold',
		{
			'bg-secondary text-secondary-content': active,
			'bg-base-200 text-base-content': !active
		}
	)

export const MobileNavItem = ({
	item,
	pathname,
	highlighting,
	onNavigate
}: IMobileNavItemProps) => {
	const currentPath = normalizePath(pathname)
	const active = highlighting && isPathActive(item, currentPath)
	const hasChildren = Boolean(item.children?.length)
	const [expanded, setExpanded] = useState(active)

	useEffect(() => {
		if (active) setExpanded(true)
	}, [active, pathname])

	if (hasChildren) {
		return (
			<li className='flex flex-col gap-3'>
				<button
					type='button'
					className={pillClass(active)}
					aria-expanded={expanded}
					onClick={() => setExpanded(prev => !prev)}
				>
					{item.label}
				</button>
				{expanded ? (
					<ul className='flex flex-col gap-4 ps-11'>
						{item.children!.map(child => (
							<li key={child.path}>
								<Link
									href={child.path}
									onClick={onNavigate}
									className={cn(
										'font-[family-name:var(--font-manrope)] text-base font-semibold text-muted',
										{
											'text-base-content':
												highlighting &&
												normalizePath(child.path) === currentPath
										}
									)}
								>
									{child.label}
								</Link>
							</li>
						))}
					</ul>
				) : null}
			</li>
		)
	}

	return (
		<li>
			<Link
				href={item.path}
				onClick={onNavigate}
				className={pillClass(active)}
			>
				{item.label}
			</Link>
		</li>
	)
}
