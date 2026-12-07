import type { BreadcrumbItem } from '@/components/breadcrumbs/Breadcrumbs'

export interface ISectionHeroTags {
	mobile: readonly string[]
	desktop: readonly string[]
}

export interface ISectionHeroProps {
	breadcrumbs: BreadcrumbItem[]
	tags: ISectionHeroTags
	title: string
	titleMobile?: string
	descriptionMobile: string
	descriptionDesktop: string
	badgeTitle: string
	badgeSubtitle: string
	imageSrc: string
	imageAlt: string
	updateBlockId?: string
}
