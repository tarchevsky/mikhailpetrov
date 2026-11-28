/** @type {import('next').NextConfig} */
const nextConfig = {
	agentRules: false,
	turbopack: {
		root: __dirname
	},
	images: {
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
