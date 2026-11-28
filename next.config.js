/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	agentRules: false,
	turbopack: {
		root: __dirname
	},
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
				port: ''
			}
		]
	}
}

module.exports = nextConfig
