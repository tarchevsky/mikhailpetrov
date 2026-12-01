'use client'

import { FONT_SWITCHER, type TSiteFontId } from '@/constants/font.constants'
import {
	getStoredFont,
	setStoredFont,
	subscribeToFont
} from '@/utils/fontPair.util'
import { CaseSensitive, Check } from 'lucide-react'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { twMerge } from 'tailwind-merge'

interface IFontSwitcherProps {
	className?: string
	variant?: 'icon' | 'button'
}

export const FontSwitcher = ({
	className,
	variant = 'icon'
}: IFontSwitcherProps) => {
	const detailsRef = useRef<HTMLDetailsElement>(null)
	const activeFont = useSyncExternalStore(
		subscribeToFont,
		getStoredFont,
		() => FONT_SWITCHER.defaultFont
	)

	useEffect(() => {
		const handlePointerDown = (event: PointerEvent) => {
			const details = detailsRef.current
			if (!details?.open) return
			if (event.target instanceof Node && details.contains(event.target))
				return
			details.open = false
		}

		document.addEventListener('pointerdown', handlePointerDown)
		return () => document.removeEventListener('pointerdown', handlePointerDown)
	}, [])

	const closeDropdown = () => {
		if (detailsRef.current) detailsRef.current.open = false
	}

	const handleSelect = (fontId: TSiteFontId) => {
		setStoredFont(fontId)
		closeDropdown()
	}

	return (
		<details
			ref={detailsRef}
			className={twMerge(
				'dropdown',
				variant === 'icon' ? 'dropdown-end' : 'w-full',
				className
			)}
		>
			<summary
				className={twMerge(
					'list-none cursor-pointer text-base-content transition-opacity hover:opacity-70 [&::-webkit-details-marker]:hidden',
					variant === 'button' &&
						'flex h-14 w-full items-center justify-center rounded-full border-[1.5px] border-base-content text-[15px] font-semibold'
				)}
				aria-label='Выбор шрифта'
			>
				{variant === 'button' ? (
					'Выбрать шрифт'
				) : (
					<CaseSensitive className='size-5' strokeWidth={2} aria-hidden />
				)}
			</summary>

			<ul
				className={twMerge(
					'menu dropdown-content z-50 mt-2 rounded-box border border-base-300 bg-base-100 px-2 py-3 shadow-sm [&_button]:rounded-full',
					variant === 'button' ? 'w-full' : 'w-52'
				)}
			>
				{FONT_SWITCHER.fonts.map(font => (
					<li key={font.id}>
						<button
							type='button'
							className='flex items-center justify-between gap-2 py-2.5'
							onClick={() => handleSelect(font.id)}
						>
							<span>{font.label}</span>
							{activeFont === font.id ? (
								<Check
									className='size-4 shrink-0'
									strokeWidth={2}
									aria-hidden
								/>
							) : null}
						</button>
					</li>
				))}
			</ul>
		</details>
	)
}
