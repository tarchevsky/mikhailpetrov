import type { MenuItem } from '@/types'

export const NAV_ITEMS: MenuItem[] = [
	{
		path: '/',
		label: 'Недвижимость',
		children: [
			{ path: '/commercial', label: 'Коммерческая' },
			{ path: '/residential', label: 'Жилая' }
		]
	},
	{ path: '/meetings', label: 'Встречи и консалтинг' },
	{ path: '/investing', label: 'Инвестирование' }
]

export const FOOTER_NAV_LINKS = NAV_ITEMS.map(({ path, label }) => ({
	href: path,
	label
}))
