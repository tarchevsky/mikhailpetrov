'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'

export const useMobileMenu = () => {
	const [isOpen, setIsOpen] = useState(false)
	const pathname = usePathname()

	const close = useCallback(() => setIsOpen(false), [])
	const toggle = useCallback(() => setIsOpen(prev => !prev), [])

	useEffect(() => {
		setIsOpen(false)
	}, [pathname])

	useEffect(() => {
		if (!isOpen) return

		const scrollY = window.scrollY
		const { body } = document

		body.style.position = 'fixed'
		body.style.top = `-${scrollY}px`
		body.style.left = '0'
		body.style.right = '0'
		body.style.overflow = 'hidden'

		return () => {
			body.style.position = ''
			body.style.top = ''
			body.style.left = ''
			body.style.right = ''
			body.style.overflow = ''
			window.scrollTo(0, scrollY)
		}
	}, [isOpen])

	useEffect(() => {
		if (!isOpen) return

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsOpen(false)
		}

		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [isOpen])

	return { isOpen, close, toggle, pathname }
}
