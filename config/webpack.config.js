module.exports = {
	module: {
		rules: [
			{
				test: /\.(mp4|webm|ogg)$/,
				use: {
					loader: 'file-loader',
					options: {
						name: '[name].[hash].[ext]',
						outputPath: 'videos/'
					}
				}
			}
		]
	}
}
