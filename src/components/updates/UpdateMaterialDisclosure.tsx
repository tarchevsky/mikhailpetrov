'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { TUpdateMaterial } from './updates.types'

interface IUpdateMaterialDisclosureProps {
	updateId: string
}

export const UpdateMaterialDisclosure = ({
	updateId
}: IUpdateMaterialDisclosureProps) => {
	const [isOpen, setIsOpen] = useState(false)
	const [materials, setMaterials] = useState<TUpdateMaterial[] | null>(null)
	const [isLoading, setIsLoading] = useState(false)

	const handleToggle = async () => {
		if (isOpen) {
			setIsOpen(false)
			return
		}

		if (!materials) {
			setIsLoading(true)
			const { UPDATE_MATERIALS } = await import('./updates.materials')
			setMaterials(UPDATE_MATERIALS[updateId] ?? [])
			setIsLoading(false)
		}

		setIsOpen(true)
	}

	return (
		<div className='flex flex-col gap-2'>
			<button
				type='button'
				className='link link-hover w-fit text-sm text-muted'
				aria-expanded={isOpen}
				onClick={handleToggle}
			>
				{isLoading ? 'Загрузка…' : isOpen ? 'Свернуть' : 'Показать материал'}
			</button>

			{isOpen && materials ? (
				<div className='flex flex-col gap-3'>
					{materials.length === 0 ? (
						<p className='m-0 text-sm text-muted'>Материал не указан</p>
					) : (
						materials.map((item, index) => {
							if (item.type === 'text') {
								return (
									<p
										key={`${updateId}-text-${index}`}
										className='m-0 whitespace-pre-wrap text-sm text-muted'
									>
										{item.content}
									</p>
								)
							}

							if (item.type === 'video') {
								return (
									<video
										key={`${updateId}-video-${index}`}
										src={item.src}
										controls
										preload='none'
										title={item.title}
										className='h-auto w-full max-w-xl'
									>
										{item.title}
									</video>
								)
							}

							return (
								<Image
									key={`${updateId}-image-${index}`}
									src={item.src}
									alt={item.alt}
									width={800}
									height={500}
									loading='lazy'
									className='h-auto w-full max-w-xl'
								/>
							)
						})
					)}
				</div>
			) : null}
		</div>
	)
}
