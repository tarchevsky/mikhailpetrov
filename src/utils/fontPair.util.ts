import { FONT_SWITCHER, type TSiteFontId } from '@/constants/font.constants'

const FONT_TRANSITION_MS = 350

const fontListeners = new Set<() => void>()

export function subscribeToFont(onStoreChange: () => void): () => void {
	fontListeners.add(onStoreChange)
	return () => {
		fontListeners.delete(onStoreChange)
	}
}

export function getStoredFont(): TSiteFontId {
	if (typeof window === 'undefined') return FONT_SWITCHER.defaultFont

	const stored = localStorage.getItem(FONT_SWITCHER.storageKey)
	const isValid = FONT_SWITCHER.fonts.some(font => font.id === stored)

	return isValid ? (stored as TSiteFontId) : FONT_SWITCHER.defaultFont
}

export function setStoredFont(fontId: TSiteFontId): void {
	localStorage.setItem(FONT_SWITCHER.storageKey, fontId)

	const html = document.documentElement
	html.classList.add('font-switching')
	html.setAttribute('data-font', fontId)

	window.setTimeout(() => {
		html.classList.remove('font-switching')
	}, FONT_TRANSITION_MS)

	fontListeners.forEach(listener => listener())
}

export function getFontInitScript(): string {
	const { storageKey, defaultFont, fonts } = FONT_SWITCHER
	const allowed = fonts.map(font => font.id)

	return `(function(){try{var d=${JSON.stringify(defaultFont)};var v=localStorage.getItem(${JSON.stringify(storageKey)});var a=${JSON.stringify(allowed)};if(v&&a.indexOf(v)!==-1)d=v;document.documentElement.setAttribute('data-font',d);}catch(e){}})();`
}
