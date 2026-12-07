import { SITE_UPDATES } from '@/components/updates/updates.data'
import type { ISiteUpdate } from '@/components/updates/updates.types'

export const getUpdatesForBlock = (blockId: string): ISiteUpdate[] =>
	SITE_UPDATES.filter(update => update.blockId === blockId)

export const isBlockUpdated = (blockId: string): boolean =>
	SITE_UPDATES.some(update => update.blockId === blockId)

export const formatUpdateDate = (isoDate: string): string => {
	const [year, month, day] = isoDate.split('-').map(Number)
	if (!year || !month || !day) return isoDate

	return new Intl.DateTimeFormat('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(new Date(year, month - 1, day))
}
