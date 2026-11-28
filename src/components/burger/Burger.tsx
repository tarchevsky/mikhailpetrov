import type { BurgerProps } from '@/types'
import cn from 'clsx'

const Burger = ({
	toggleMenu,
	isActive,
	className,
	isBurgerVersion = false,
	ariaControls = 'mobile-menu'
}: BurgerProps) => {
	return (
		<button
			type='button'
			className={cn(
				'relative z-20 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-base-200',
				{ 'md:hidden': !isBurgerVersion },
				className
			)}
			aria-label={isActive ? 'Закрыть меню' : 'Открыть меню'}
			aria-expanded={isActive}
			aria-controls={ariaControls}
			onClick={toggleMenu}
		>
			{isActive ? (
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
			) : (
				<svg
					width='18'
					height='12'
					viewBox='0 0 18 12'
					fill='none'
					aria-hidden='true'
					role='presentation'
				>
					<path
						d='M0 1h18M0 6h18M0 11h18'
						stroke='currentColor'
						strokeWidth='1.5'
					/>
				</svg>
			)}
		</button>
	)
}

export default Burger
