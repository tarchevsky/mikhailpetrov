'use client'

import Burger from '@/components/burger/Burger'
import {
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import type { HeaderProps, MenuItem } from '@/types'
import cn from 'clsx'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import FadeIn from '../fadeIn/FadeIn'
import { Logo } from '../logo/Logo'
import styles from './Header.module.scss'

const Header = ({
	highlighting = false,
	isBurgerVersion = false
}: HeaderProps) => {
	const [isMenuActive, setIsMenuActive] = useState(false)
	const pathname = usePathname()

	const menuItems: MenuItem[] = [
		{ path: '/', label: 'Недвижимость' },
		{ path: '/meetings', label: 'Встречи и консалтинг' },
		{ path: '/investing', label: 'Инвестирование' }
	]

	const toggleMenu = () => setIsMenuActive(prev => !prev)

	const handleMenuItemClick = (path: string) => {
		if (path === pathname) setIsMenuActive(false)
	}

	useEffect(() => {
		setIsMenuActive(false)
	}, [pathname])

	useEffect(() => {
		document.body.style.overflow = isMenuActive ? 'hidden' : 'unset'
	}, [isMenuActive])

	return (
		<FadeIn className='cont'>
			<header className='relative flex gap-4 justify-between items-center py-4 m-auto md:py-7'>
				<Logo className='z-20' logo='Михаил Петров' />
				<nav
					className={cn(
						{ [styles.active]: isMenuActive },
						'fixed z-20 w-full h-full end-0 bottom-0 -translate-y-full opacity-0 transition-all duration-300 ease-out',
						{
							'md:static md:w-auto md:h-auto md:translate-y-0 md:opacity-100 md:flex md:items-center md:gap-6 md:flex-1 md:justify-center':
								!isBurgerVersion
						}
					)}
					aria-label='Основная навигация'
				>
					<ul
						className={cn(
							'absolute menu flex-nowrap gap-3 start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
							{
								'md:static md:menu-horizontal md:translate-y-0 md:translate-x-0 md:p-0':
									!isBurgerVersion
							}
						)}
					>
						{menuItems.map(item => (
							<li
								key={item.path}
								className={cn(styles.item, 'block text-center opacity-0', {
									'md:opacity-100': !isBurgerVersion
								})}
							>
								<Link
									className={cn(
										'px-5 py-2.5 font-[family-name:var(--font-manrope)] text-[15px] font-semibold rounded-full',
										{
											'bg-secondary text-secondary-content':
												highlighting && item.path === pathname,
											'bg-transparent text-base-content':
												!highlighting || item.path !== pathname
										}
									)}
									href={item.path}
									onClick={() => handleMenuItemClick(item.path)}
								>
									{item.label}
								</Link>
							</li>
						))}
						<li className='md:hidden justify-center pt-4'>
							<a
								href={PHONE_HREF}
								className='font-[family-name:var(--font-manrope)] text-[15px] font-semibold'
							>
								{PHONE}
							</a>
						</li>
						<li className='md:hidden justify-center'>
							<a
								href={TELEGRAM_URL}
								target='_blank'
								rel='noopener noreferrer'
								className='btn btn-primary rounded-full'
							>
								Написать в Telegram
							</a>
						</li>
					</ul>
				</nav>
				<div className='hidden md:flex items-center gap-6 z-20'>
					<a
						href={PHONE_HREF}
						className='font-[family-name:var(--font-manrope)] text-[15px] font-semibold whitespace-nowrap'
					>
						{PHONE}
					</a>
					<a
						href={TELEGRAM_URL}
						target='_blank'
						rel='noopener noreferrer'
						className='btn btn-primary rounded-full px-[22px] h-11 min-h-11'
					>
						Написать в Telegram
					</a>
				</div>
				<Burger toggleMenu={toggleMenu} isActive={isMenuActive} />
			</header>
		</FadeIn>
	)
}

export default Header
