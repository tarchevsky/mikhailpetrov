export const UpdateKind = {
	Text: 'text',
	Design: 'design',
	Video: 'video',
	Photo: 'photo'
} as const

export type TUpdateKind = (typeof UpdateKind)[keyof typeof UpdateKind]

export const UpdateFilter = {
	All: 'all',
	...UpdateKind
} as const

export type TUpdateFilter = (typeof UpdateFilter)[keyof typeof UpdateFilter]

export type TUpdateMaterial =
	| { type: 'text'; content: string }
	| { type: 'image'; src: string; alt: string }
	| { type: 'video'; src: string; title: string }

export interface ISiteUpdate {
	id: string
	/** ISO-дата YYYY-MM-DD */
	date: string
	kind: TUpdateKind
	/** Человекочитаемое имя страницы */
	page: string
	pageHref: string
	/** Человекочитаемое имя блока */
	block: string
	/** Стабильный id блока для маркера на странице */
	blockId: string
}
