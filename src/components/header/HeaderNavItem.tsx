'use client'

import type { MenuItem } from '@/types'
import cn from 'clsx'
import Link from 'next/link'

const linkClass =
	'px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold rounded-full'

interface IHeaderNavItemProps {
	item: MenuItem
	pathname: string
	highlighting: boolean
}

const isPathActive = (item: MenuItem, pathname: string) => {
	if (item.path === pathname) return true
	return item.children?.some(child => child.path === pathname) ?? false
}

export const HeaderNavItem = ({
	item,
	pathname,
	highlighting
}: IHeaderNavItemProps) => {
	const active = highlighting && isPathActive(item, pathname)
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
											'bg-base-200': highlighting && child.path === pathname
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
