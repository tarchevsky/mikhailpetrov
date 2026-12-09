'use client'

import type { MenuItem } from '@/types'
import { normalizePath } from '@/utils/path.util'
import cn from 'clsx'
import Link from 'next/link'

const linkClass =
	'px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold rounded-full'

interface IHeaderNavItemProps {
	item: MenuItem
	pathname: string
	highlighting: boolean
}

const isPathActive = (item: MenuItem, currentPath: string) => {
	if (normalizePath(item.path) === currentPath) return true
	return (
		item.children?.some(child => normalizePath(child.path) === currentPath) ??
		false
	)
}

export const HeaderNavItem = ({
	item,
	pathname,
	highlighting
}: IHeaderNavItemProps) => {
	const currentPath = normalizePath(pathname)
	const active = highlighting && isPathActive(item, currentPath)
	const itemClass = cn(linkClass, {
		'bg-secondary text-secondary-content': active,
		'bg-transparent text-base-content': !active
	})

	return (
		<li className='block text-center'>
			{item.children?.length ? (
				<details key={pathname} className='dropdown'>
					<summary className={cn(itemClass, 'cursor-pointer')}>
						{item.label}
					</summary>
					<ul className='menu dropdown-content z-30 mt-2 w-52 rounded-box bg-base-100 p-2 text-left text-base-content shadow-sm'>
						{item.children.map(child => (
							<li key={child.path}>
								<Link
									href={child.path}
									className={cn(
										'font-[family-name:var(--font-manrope)] text-[15px] font-semibold',
										{
											'bg-base-200':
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
				</details>
			) : (
				<Link href={item.path} className={itemClass}>
					{item.label}
				</Link>
			)}
		</li>
	)
}
