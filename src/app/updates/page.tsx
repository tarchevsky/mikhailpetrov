import { PageIntro } from '@/components/pageIntro/PageIntro'
import { UpdatesList } from '@/components/updates/UpdatesList'
import FadeIn from '@/components/fadeIn/FadeIn'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Обновления',
	description: 'Журнал последних обновлений сайта: текст, дизайн, видео, фото',
	robots: {
		index: false,
		follow: false,
		nocache: true,
		googleBot: {
			index: false,
			follow: false,
			noimageindex: true
		}
	}
}

export default function UpdatesPage() {
	return (
		<>
			<PageIntro
				breadcrumbs={[
					{ label: 'Главная', href: '/' },
					{ label: 'Обновления' }
				]}
				title='Обновления'
				description='Здесь фиксируем, что изменилось на сайте: тексты, дизайн, видео и фото — с датой, страницей и блоком.'
			/>
			<FadeIn tag='section' className='cont pb-16'>
				<UpdatesList />
			</FadeIn>
		</>
	)
}
