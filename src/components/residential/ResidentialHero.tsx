import { SectionHero } from '@/components/sectionHero/SectionHero'
import { RESIDENTIAL_HERO } from './residential.data'

const BREADCRUMBS = [
	{ label: 'Главная', href: '/' },
	{ label: 'Недвижимость', href: '/' },
	{ label: 'Жилая' }
]

export const ResidentialHero = () => {
	return (
		<SectionHero
			breadcrumbs={BREADCRUMBS}
			updateBlockId='residential-hero'
			{...RESIDENTIAL_HERO}
		/>
	)
}
