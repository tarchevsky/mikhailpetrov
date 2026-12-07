import { cn } from '@/utils/cn'
import { isBlockUpdated } from '@/utils/siteUpdate.util'

interface IUpdateMarkerProps {
	blockId: string
	className?: string
}

/** Точка «блок обновлён» — warning (#fac100). Рендерится только если есть запись в SITE_UPDATES. */
export const UpdateMarker = ({ blockId, className }: IUpdateMarkerProps) => {
	if (!isBlockUpdated(blockId)) return null

	return (
		<span
			className={cn(
				'inline-block size-2.5 shrink-0 rounded-full bg-warning',
				className
			)}
			role='status'
			aria-label='Блок недавно обновлён'
			title='Блок недавно обновлён'
		/>
	)
}
