import Image from 'next/image'
import Link from 'next/link'

interface ILogoProps {
	width?: number
	height?: number
	className?: string
	href?: string
	type?: 'file' | 'text'
	logo?: string
	src?: string
	alt?: string
}

export const Logo = ({
	width = 150,
	height = 150,
	className = '',
	href = '/',
	type = 'text',
	logo = 'Михаил Петров',
	src = '/logo/logo-light.svg',
	alt = 'Михаил Петров'
}: ILogoProps) => {
	return (
		<Link href={href} className={className || undefined}>
			{type === 'text' ? (
				<span
					className='font-[family-name:var(--font-manrope)] font-extrabold text-[22px] tracking-[-0.3px]'
					dangerouslySetInnerHTML={{ __html: logo }}
				/>
			) : (
				<Image
					src={src}
					alt={alt}
					width={width}
					height={height}
					priority
				/>
			)}
		</Link>
	)
}
