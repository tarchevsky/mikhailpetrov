import { SectionHero } from '@/components/sectionHero/SectionHero'
import { COMMERCIAL_HERO } from './commercial.data'

const BREADCRUMBS = [
	{ label: 'Главная', href: '/' },
	{ label: 'Недвижимость', href: '/' },
	{ label: 'Коммерческая' }
]

export const CommercialHero = () => {
	return (
		<SectionHero
			breadcrumbs={BREADCRUMBS}
			updateBlockId='commercial-hero'
			{...COMMERCIAL_HERO}
		/>
	)
}
