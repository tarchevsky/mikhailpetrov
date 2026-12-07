export interface ICommercialStat {
	id: string
	value: string
	valueAccent?: boolean
	labelMobile: string
	labelDesktop: string
}

export interface ICommercialObject {
	id: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export interface ICommercialService {
	id: string
	number: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export interface ICommercialStep {
	id: string
	number: string
	title: string
	descriptionMobile: string
	descriptionDesktop: string
}

export interface ICommercialProject {
	id: string
	tag: string
	title: string
	showOnMobile: boolean
}

export interface ICommercialFaqItem {
	id: string
	question: string
	questionMobile?: string
	answerMobile: string
	answerDesktop: string
}
