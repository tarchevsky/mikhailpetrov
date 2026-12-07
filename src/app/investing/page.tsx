import { PageIntro } from '@/components/pageIntro/PageIntro'
import { Talk } from '@/components/talk/Talk'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Инвестирование',
	description:
		'Жилая недвижимость как актив: ликвидность, капитализация и ценность на будущее'
}

export default function InvestingPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Инвестирование' }
				]}
				updateBlockId='investing-intro'
				title='Дом, в котором хочется жить. Актив, который выгодно иметь.'
				description='Даже если недвижимость приобретается для личного пользования, она не должна становиться финансовым пассивом. Правильный объект сохраняет востребованность рынком, потенциал капитализации и возможность выгодной реализации. Подбираем недвижимость, которая делает жизнь лучше сегодня и сохраняет финансовую ценность завтра.'
			/>
			<Talk />
		</>
	)
}
