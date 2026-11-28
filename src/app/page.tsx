import Accordion from '@/components/accordion/Accordion'
import Carousel from '@/components/carousel/Carousel'
import CarouselBeyond from '@/components/carouselBeyond/CarouselBeyond'
import ModalContactForm from '@/components/contactForm/ModalContactForm'
import { Hero } from '@/components/hero/Hero'
import { images } from '@/components/infiniteMasonry/images'
import InfiniteMasonry from '@/components/infiniteMasonry/InfiniteMasonry'
import Masonry from '@/components/masonry/Masonry'
import { MaterialSlider } from '@/components/materialSlider/MaterialSlider'
import { CaseStudy } from '@/components/caseStudy/CaseStudy'
import { Clients } from '@/components/clients/Clients'
import { Projects } from '@/components/projects/Projects'
import { Residential } from '@/components/residential/Residential'
import { Services } from '@/components/services/Services'
import { Trust } from '@/components/trust/Trust'
import TextWithButton from '@/components/textWithButton/TextWithButton'
import type { Metadata } from 'next'
import { carousel } from './carousel'
import { contactFormFields } from './contactFormFields'

export const metadata: Metadata = {
	title: 'Главная',
	description: 'Дескрипшен главной страницы'
}

export default function HomePage() {
	return (
		<>
			<Hero />
			<Services />
			<Residential />
			<Trust />
			<Projects />
			<CaseStudy />
			<Clients />
			<TextWithButton
				modalContent={
					<ModalContactForm
						fields={contactFormFields}
						message='Спасибо за заявку и проявленный интерес! Мы скоро свяжемся с вами.'
					/>
				}
			/>
			<Accordion
				tab1='Какой-то заголовок'
				content1='Какой-то текст'
				tab2='Какой-то заголовок'
				content2='Какой-то текст'
				tab3='Какой-то заголовок'
				content3='Какой-то текст'
			/>
			<CarouselBeyond />
			<Carousel
				slides={carousel}
				navigationPosition='side'
				paginationPosition='inside'
				height={{
					mobile: '300px',
					desktop: '600px'
				}}
				bottomNav={{
					marginBottom: {
						mobile: '50px',
						desktop: '70px'
					},
					arrowsOffset: {
						mobile: '40px',
						desktop: '75px'
					}
				}}
				sideNavWidth={{
					mobile: '95%',
					desktop: '85%'
				}}
				pagination={{
					offset: {
						mobile: '38px',
						desktop: '60px'
					}
				}}
				arrows={{
					size: {
						mobile: '28px',
						desktop: '50px'
					},
					iconSize: {
						mobile: '12px',
						desktop: '14px'
					}
				}}
			/>
			<MaterialSlider />
			<Masonry images={images} />
			<InfiniteMasonry images={images} />
		</>
	)
}
