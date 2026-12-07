import { ResidentialHero } from '@/components/residential/ResidentialHero'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Жилая недвижимость',
	description:
		'Дом, в котором хочется жить. Актив, который выгодно иметь. Подбор, покупка, продажа и flipping.'
}

export default function ResidentialPage() {
	return (
		<>
			<ResidentialHero />
			<Talk />
		</>
	)
}
