import Link from 'next/link'
import type { ICaseStudy } from './caseStudy.data'
import { CaseStudyDetails } from './CaseStudyDetails'

interface ICaseStudyCardProps {
	item: ICaseStudy
	expanded: boolean
	onToggle: () => void
}

const actionsClassName =
	'flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-5'

export const CaseStudyCard = ({
	item,
	expanded,
	onToggle
}: ICaseStudyCardProps) => {
	const { details } = item
	const canExpand = Boolean(details)

	const renderActions = () => (
		<div className={actionsClassName}>
			{canExpand ? (
				<button
					type='button'
					onClick={onToggle}
					aria-expanded={expanded}
					className='btn btn-secondary h-[42px] min-h-[42px] w-full rounded-full px-[22px] text-[15px] font-medium lg:h-[43px] lg:min-h-[43px] lg:w-fit lg:text-base'
				>
					{expanded ? 'Свернуть  ↑' : 'Подробнее  ↓'}
				</button>
			) : null}
			<Link
				href={item.href}
				className='text-center text-[15px] font-medium text-base-content lg:text-left lg:text-base'
			>
				Читать кейс целиком  →
			</Link>
		</div>
	)

	return (
		<article className='flex h-full flex-col gap-4 rounded-[24px] bg-base-200 p-3 pb-5 lg:gap-6 lg:rounded-[32px] lg:p-6'>
			<div className='flex flex-col gap-4 lg:flex-row lg:gap-12'>
				<figure
					className='flex aspect-[311/200] w-full shrink-0 items-center justify-center rounded-[20px] bg-[#d8cfc3] lg:aspect-auto lg:h-[460px] lg:w-[480px] lg:rounded-3xl'
					aria-label='Фото объекта'
				>
					<span className='text-[13px] text-muted lg:text-sm' aria-hidden='true'>
						Фото объекта
					</span>
				</figure>

				<div className='flex min-w-0 flex-1 flex-col gap-3.5 px-1 lg:gap-5 lg:px-0'>
					<div className='flex flex-wrap items-center gap-2.5'>
						<span className='inline-flex items-center rounded-full bg-primary px-2.5 py-1 font-[family-name:var(--font-manrope)] text-xs font-medium text-primary-content lg:px-3 lg:text-[13px]'>
							Кейс
						</span>
						<span className='text-[13px] text-muted lg:text-[15px]'>
							{item.category}
						</span>
					</div>

					<h3 className='m-0 font-[family-name:var(--font-manrope)] text-2xl font-bold leading-[1.2] lg:text-[40px] lg:leading-[1.15]'>
						{item.title}
					</h3>

					<p className='m-0 text-[15px] leading-[1.5] text-muted lg:hidden'>
						{item.descriptionMobile}
					</p>
					<p className='m-0 hidden text-lg leading-[1.5] text-muted lg:block'>
						{item.descriptionDesktop}
					</p>

					<ul className='m-0 grid list-none grid-cols-3 gap-2 p-0 lg:max-w-[590px] lg:gap-5'>
						{item.stats.map(stat => (
							<li key={stat.value} className='flex flex-col gap-1'>
								<span className='font-[family-name:var(--font-manrope)] text-[26px] font-bold leading-none lg:text-[44px]'>
									{stat.value}
								</span>
								<span className='text-xs text-muted lg:text-[15px]'>
									<span className='lg:hidden'>{stat.labelMobile}</span>
									<span className='hidden lg:inline'>{stat.labelDesktop}</span>
								</span>
							</li>
						))}
					</ul>

					<div className={expanded ? 'hidden lg:block' : undefined}>
						{renderActions()}
					</div>
				</div>
			</div>

			{canExpand && expanded && details ? (
				<>
					<CaseStudyDetails details={details} />
					<div className='lg:hidden'>{renderActions()}</div>
				</>
			) : null}
		</article>
	)
}
