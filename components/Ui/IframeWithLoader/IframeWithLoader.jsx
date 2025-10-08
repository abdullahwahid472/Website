import React, { useState } from 'react'
import Loader from '../Loader/Loader'
import styles from './IframeWithLoader.module.css'

const IframeWithLoader = ({ className = '', src, title, ...props }) => {
	const [loading, setloading] = useState(true)

	return (
		<>
			{loading && (
				<div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}>
					<Loader className={styles.iframe_loader} />
				</div>
			)}
			<iframe {...props} onLoad={() => setloading(false)} className={className} src={src} title={title} allow='autoplay' allowFullScreen width='100%' height='100%' />
		</>
	)
}

export default IframeWithLoader
