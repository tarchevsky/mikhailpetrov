export const FONT_SWITCHER = {
	enabled: true,
	storageKey: 'petrov-font',
	defaultFont: 'brand',
	fonts: [
		{ id: 'brand', label: 'Бренд' },
		{ id: 'classic', label: 'Классика' },
		{ id: 'modern', label: 'Современный' },
		{ id: 'soft', label: 'Мягкий' },
		{ id: 'editorial', label: 'Редакционный' },
		{ id: 'book', label: 'Книжный' }
	]
} as const

export type TSiteFontId = (typeof FONT_SWITCHER.fonts)[number]['id']
