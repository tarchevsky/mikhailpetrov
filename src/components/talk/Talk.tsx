import {
	EMAIL,
	EMAIL_HREF,
	PHONE,
	PHONE_HREF,
	TELEGRAM_URL
} from '@/constants/contacts.constants'
import FadeIn from '../fadeIn/FadeIn'
import { UpdateMarker } from '../updateMarker/UpdateMarker'

interface ITalkProps {
	title?: string
	subtitle?: string
	updateBlockId?: string
}

export const Talk = ({
	title = 'Давайте поговорим',
	subtitle = 'Звоните или пишите напрямую — отвечаю сам.',
	updateBlockId
}: ITalkProps) => {
	return (
		<FadeIn
			tag='section'
			className='cont flex flex-col gap-3.5 py-14 lg:items-center lg:gap-7 lg:py-[100px]'
		>
			<div className='flex items-start gap-2 lg:justify-center'>
				<h2 className='m-0 font-[family-name:var(--font-manrope)] text-[40px] font-extrabold leading-[44px] tracking-[-1px] lg:text-center lg:text-[72px] lg:leading-[76px] lg:tracking-[-2px]'>
					{title}
				</h2>
				{updateBlockId ? (
					<UpdateMarker blockId={updateBlockId} className='mt-3' />
				) : null}
			</div>
			<p className='m-0 text-base leading-[1.2] text-muted lg:text-center lg:text-xl'>
				{subtitle}
			</p>

			<div className='flex w-full flex-col gap-3.5 lg:w-auto lg:flex-row lg:gap-3'>
				<a
					href={PHONE_HREF}
					className='btn btn-secondary h-[58px] min-h-[58px] w-full rounded-full px-5 text-base font-semibold lg:h-[65px] lg:min-h-[65px] lg:w-auto lg:px-8 lg:text-lg'
				>
					{PHONE}
				</a>
				<a
					href={EMAIL_HREF}
					className='btn btn-outline h-[60px] min-h-[60px] w-full rounded-full border-secondary px-5 text-base font-semibold text-secondary hover:bg-secondary hover:text-secondary-content lg:h-[67px] lg:min-h-[67px] lg:w-auto lg:px-8 lg:text-lg'
				>
					{EMAIL}
				</a>
				<a
					href={TELEGRAM_URL}
					target='_blank'
					rel='noopener noreferrer'
					className='btn btn-primary h-[58px] min-h-[58px] w-full rounded-full px-5 text-base font-semibold lg:h-[65px] lg:min-h-[65px] lg:w-auto lg:px-8 lg:text-lg'
				>
					Telegram
				</a>
			</div>
		</FadeIn>
	)
}
