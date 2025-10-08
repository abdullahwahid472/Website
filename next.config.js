/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	swcMinify: true
}

module.exports = nextConfig

module.exports = {
	images: {
		domains: ['i.vimeocdn.com', 'mir-s3-cdn-cf.behance.net']
	}
}
