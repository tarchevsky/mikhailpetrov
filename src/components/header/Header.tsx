'use client'

import Burger from '@/components/burger/Burger'
import { FontSwitcher } from '@/components/fontSwitcher/FontSwitcher'
import {
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import { FONT_SWITCHER } from '@/constants/font.constants'
import { NAV_ITEMS } from '@/constants/nav.constants'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import type { HeaderProps } from '@/types'
import cn from 'clsx'
import FadeIn from '../fadeIn/FadeIn'
import { Logo } from '../logo/Logo'
import { HeaderNavItem } from './HeaderNavItem'
import { MobileMenu } from './MobileMenu'

const Header = ({
	highlighting = false,
	isBurgerVersion = false
}: HeaderProps) => {
	const { isOpen, close, toggle, pathname } = useMobileMenu()

	return (
		<>
			<FadeIn className='cont'>
				<header
					className={cn(
						'relative m-auto flex items-center justify-between gap-4 py-4 md:py-7',
						isOpen && 'invisible'
					)}
					aria-hidden={isOpen || undefined}
				>
					<Logo className='z-20' logo='Михаил Петров' />
					<nav
						className={cn('hidden flex-1 items-center justify-center gap-6', {
							'md:flex': !isBurgerVersion
						})}
						aria-label='Основная навигация'
					>
						<ul className='menu menu-horizontal flex-nowrap gap-3 p-0'>
							{NAV_ITEMS.map(item => (
								<HeaderNavItem
									key={item.path}
									item={item}
									pathname={pathname}
									highlighting={highlighting}
								/>
							))}
						</ul>
					</nav>
					<div className='z-20 hidden items-center gap-6 md:flex'>
						{FONT_SWITCHER.enabled ? <FontSwitcher /> : null}
						<a
							href={PHONE_HREF}
							className='whitespace-nowrap font-[family-name:var(--font-manrope)] text-[15px] font-semibold'
						>
							{PHONE}
						</a>
						<a
							href={TELEGRAM_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='btn btn-primary h-11 min-h-11 rounded-full px-[22px]'
						>
							Написать в Telegram
						</a>
					</div>
					<Burger
						toggleMenu={toggle}
						isActive={isOpen}
						isBurgerVersion={isBurgerVersion}
						ariaControls='mobile-menu'
					/>
				</header>
			</FadeIn>
			<MobileMenu
				isOpen={isOpen}
				pathname={pathname}
				highlighting={highlighting}
				onClose={close}
				isBurgerVersion={isBurgerVersion}
			/>
		</>
	)
}

export default Header
