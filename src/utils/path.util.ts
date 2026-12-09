export const normalizePath = (path: string): string =>
	path.length > 1 ? path.replace(/\/+$/, '') : path
