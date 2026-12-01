'use client'

import { FontSwitcher } from '@/components/fontSwitcher/FontSwitcher'
import {
	EMAIL,
	EMAIL_HREF,
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import { FONT_SWITCHER } from '@/constants/font.constants'
import { NAV_ITEMS } from '@/constants/nav.constants'
import { createPortal } from 'react-dom'
import { Logo } from '../logo/Logo'
import { MobileNavItem } from './MobileNavItem'

interface IMobileMenuProps {
	isOpen: boolean
	pathname: string
	highlighting: boolean
	onClose: () => void
	isBurgerVersion?: boolean
}

export const MobileMenu = ({
	isOpen,
	pathname,
	highlighting,
	onClose,
	isBurgerVersion = false
}: IMobileMenuProps) => {
	if (!isOpen || typeof document === 'undefined') return null

	return createPortal(
		<div
			className={
				isBurgerVersion
					? 'fixed inset-0 z-50'
					: 'fixed inset-0 z-50 md:hidden'
			}
			role='dialog'
			aria-modal='true'
			aria-label='Мобильное меню'
			id='mobile-menu'
		>
			<button
				type='button'
				className='absolute inset-0 bg-[color:var(--color-base-content)]/45'
				aria-label='Закрыть меню'
				onClick={onClose}
			/>
			<div className='absolute inset-x-0 top-0 flex max-h-[100dvh] flex-col overflow-y-auto rounded-b-[28px] bg-base-100 px-4 pb-6 pt-4 sm:px-5'>
				<div className='mb-8 flex min-h-11 items-center justify-between gap-4'>
					<Logo logo='Михаил Петров' />
					<button
						type='button'
						className='flex size-11 shrink-0 items-center justify-center rounded-full bg-base-200'
						aria-label='Закрыть меню'
						onClick={onClose}
					>
						<svg
							width='16'
							height='16'
							viewBox='0 0 16 16'
							fill='none'
							aria-hidden='true'
							role='presentation'
						>
							<path
								d='M2 2L14 14M14 2L2 14'
								stroke='currentColor'
								strokeWidth='1.6'
							/>
						</svg>
					</button>
				</div>
				<nav aria-label='Мобильная навигация'>
					<ul className='flex flex-col gap-2'>
						{NAV_ITEMS.map(item => (
							<MobileNavItem
								key={item.path}
								item={item}
								pathname={pathname}
								highlighting={highlighting}
								onNavigate={onClose}
							/>
						))}
					</ul>
				</nav>
				<div className='mt-6 flex flex-col gap-3'>
					{FONT_SWITCHER.enabled ? (
						<FontSwitcher variant='button' />
					) : null}
					<a
						href={TELEGRAM_URL}
						target='_blank'
						rel='noopener noreferrer'
						className='btn btn-primary h-14 min-h-14 w-full rounded-full'
					>
						Написать в Telegram
					</a>
					<a
						href={PHONE_HREF}
						className='btn btn-outline h-14 min-h-14 w-full rounded-full border-[1.5px] border-base-content'
					>
						{PHONE}
					</a>
					<a
						href={EMAIL_HREF}
						className='pt-1 font-[family-name:var(--font-golos)] text-[15px] text-base-content'
					>
						{EMAIL}
					</a>
				</div>
			</div>
		</div>,
		document.body
	)
}
