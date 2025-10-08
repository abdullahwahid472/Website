const images = [
	{
		id: 1,
		image_type: 'vimeo',
		video_id: '684900762',
		thumbnail: 'https://i.vimeocdn.com/video/1388058916-e63f6bcb7e1da0861e848d4d6e38f7ba3c2312ca9145f18a8b18bd936e06f7ba-d_960x540',
		type: ['Modeling', 'Lighting', 'Animation']
	},
	{
		id: 2,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/779d6d177450147.64d63503486ed.png',
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 3,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/897da3177450395.64d635dde6bf4.png',
		type: ['Lighting', 'Scene', 'Creation', 'Render', 'Compositing']
	},
	{
		id: 4,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/c384e0177450577.64d63680eb2da.png',
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 6,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/2800_opt_1/4300e4210416845.6710c7f2dcf2b.jpg',
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 7,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/c37b7d210503711.6712325c55752.png',
		images: [
			'https://mir-s3-cdn-cf.behance.net/project_modules/fs/c37b7d210503711.6712325c55752.png',
			'https://mir-s3-cdn-cf.behance.net/project_modules/fs/3f79a0210503711.6712325c54b01.png',
			'https://mir-s3-cdn-cf.behance.net/project_modules/fs/6fab20210503711.6712325c55c4b.png',
			'https://mir-s3-cdn-cf.behance.net/project_modules/fs/836223210503711.6712325c563e3.png',
			'https://mir-s3-cdn-cf.behance.net/project_modules/fs/87f3a0210503711.6712325c54fc7.png'
		],
		type: ['Lighting', 'Render', 'Compositing']
	},
	{
		id: 8,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/94bb78210565743.67136bcf98dcb.png',
		type: ['Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 9,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/b7eaf2210784907.67178a68b982a.png',
		images: ['https://mir-s3-cdn-cf.behance.net/project_modules/fs/b7eaf2210784907.67178a68b982a.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/f0d6e3210784907.67178a68b9fe0.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/4eed8c210784907.67178a68b8e3e.png'],
		type: ['Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 10,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/2682d0210785009.67178abc66cb6.png',
		images: ['https://mir-s3-cdn-cf.behance.net/project_modules/fs/2682d0210785009.67178abc66cb6.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/35458f210785009.67178abc67436.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/a92818210785009.67178abc67e67.png'],
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 11,
		image: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/78ce16210953943.671a185ca6d87.jpg',
		images: ['https://mir-s3-cdn-cf.behance.net/project_modules/fs/78ce16210953943.671a185ca6d87.jpg', 'https://mir-s3-cdn-cf.behance.net/project_modules/fs/78ce16210953943.671a185ca6d87.jpg'],
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 12,
		video_id: '1022887758',
		image_type: 'vimeo',
		thumbnail: 'https://i.vimeocdn.com/video/1941926406-cf3c9d14b5a4364453c09aba12edf7da3f16d91f008ca93e0f045de96ac98a45-d_960x540',
		type: ['Modeling', 'Lighting', 'Materials', 'Textures', 'Render', 'Compositing']
	},
	{
		id: 13,
		video_id: '1022888337',
		image_type: 'vimeo',
		thumbnail: 'https://i.vimeocdn.com/video/1941927121-d30f68e81bd64a0e4b469be1f393efaea70f039a7cf4623e89eefde658d10e8b-d_960x540',
		type: ['Animation']
	},
	{
		id: 14,
		video_id: '1022888755',
		thumbnail: 'https://i.vimeocdn.com/video/1941927594-07588b140808456ff29cacaa73cb68ef3abb2b1e2ad0cec9cd6ae79527cbc5bb-d_960x540',
		image_type: 'vimeo',
		type: ['Animation']
	},
	{
		id: 15,
		video_id: '1022889254',
		image_type: 'vimeo',
		thumbnail: 'https://i.vimeocdn.com/video/1941928170-8b72cf43693848d0e37895ec4ad4f5c47c924d5275105f0f3c2c440baf677d02-d_960x540',
		type: ['Animation']
	},
	{
		id: 16,
		image_type: 'vimeo',
		video_id: '853699693',
		thumbnail: 'https://i.vimeocdn.com/video/1709321109-3edd54907b0b72f0481b7371c8eb696c89cc1be7e2d67683127d8acb2a63f42d-d_960x540',
		type: ['Animation']
	},
	{
		id: 17,
		image_type: 'vimeo',
		video_id: '853699932',
		thumbnail: 'https://i.vimeocdn.com/video/1709321514-8d7fb44890c0c262f84ca027afc8b55e47b44d8f92b139a66ce3bccde7bea479-d_960x540',
		type: ['Animation']
	},
	{
		id: 18,
		image_type: 'vimeo',
		video_id: '853700058',
		thumbnail: 'https://i.vimeocdn.com/video/1709321668-101c575e72fdafad50dd35d6487ef77c1951519891f959e1fa91ca8b390f7152-d_960x540',
		type: ['Animation']
	},
	{
		id: 19,
		image_type: 'vimeo',
		video_id: '853700399',
		thumbnail: 'https://i.vimeocdn.com/video/1709322743-400ae9d2eb4cf4e43fc9b0abfcf108fadbd4a0a1c0b4822b270e045f686969ca-d_959x398',
		type: ['Animation']
	}
]

export default images
