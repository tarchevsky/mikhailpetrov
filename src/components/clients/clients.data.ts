export interface IClientLogo {
	id: string
	src: string
	alt: string
	showOnMobile: boolean
}

export const CLIENTS_SECTION = {
	title: 'Клиенты',
	founderLabel: 'Основатель\nSmart Estate Moscow',
	smartEstateLogo: {
		src: '/clients/smart-estate.png',
		alt: 'Smart Estate Moscow',
		width: 90,
		height: 56
	}
} as const

export const CLIENT_LOGOS: IClientLogo[] = [
	{ id: '01', src: '/clients/01.png', alt: 'Метрополис', showOnMobile: true },
	{ id: '02', src: '/clients/02.png', alt: 'Едим дома', showOnMobile: true },
	{ id: '03', src: '/clients/03.png', alt: 'garden mir', showOnMobile: true },
	{ id: '04', src: '/clients/04.png', alt: 'Zelenopark', showOnMobile: true },
	{ id: '05', src: '/clients/05.png', alt: 'Авиапарк', showOnMobile: true },
	{ id: '06', src: '/clients/06.png', alt: 'Europa City Mall', showOnMobile: true },
	{ id: '07', src: '/clients/07.png', alt: 'udcкафе', showOnMobile: false },
	{ id: '08', src: '/clients/08.png', alt: 'zuhra', showOnMobile: true },
	{ id: '09', src: '/clients/09.png', alt: "O'nail", showOnMobile: true },
	{ id: '10', src: '/clients/10.png', alt: 'Текстиль Профи', showOnMobile: true },
	{ id: '11', src: '/clients/11.png', alt: 'Edim Kak Doma', showOnMobile: false },
	{ id: '12', src: '/clients/12.png', alt: 'Gloria Jeans', showOnMobile: false },
	{ id: '13', src: '/clients/13.png', alt: 'Ferrari Store', showOnMobile: false },
	{ id: '14', src: '/clients/14.png', alt: "McDonald's", showOnMobile: false },
	{ id: '15', src: '/clients/15.png', alt: 'Herbarium', showOnMobile: false },
	{ id: '16', src: '/clients/16.png', alt: 'Twin-S', showOnMobile: false },
	{ id: '17', src: '/clients/17.png', alt: 'Изум Город', showOnMobile: false },
	{ id: '18', src: '/clients/18.png', alt: '4Daily', showOnMobile: false }
]
