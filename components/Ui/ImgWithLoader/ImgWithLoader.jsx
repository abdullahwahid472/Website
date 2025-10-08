import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import styles from './ImgWithLoader.module.css'
import Loader from '../Loader/Loader'

const ImgWithLoader = ({ src, alt, bg, loaderColor, loaderType, onClick, children, type, imagesLoaded, className = '', ...props }) => {
	const [loading, setloading] = useState(() => src !== null || src !== '' || (src !== undefined && true))

	return (
		<div className={`${styles.img_wrapper} ${bg === 'bg' ? styles.bg : undefined} transition ${className}`} onClick={onClick}>
			{loading && (
				<div style={{ display: 'flex', alignContent: 'center', justifyContent: 'center' }}>
					<Loader />
				</div>
			)}
			<div style={{ opacity: loading ? '0' : '1', height: '100%' }} className='transition'>
				<Image {...props} onLoadingComplete={() => setloading(false)} src={src} alt={alt} />
			</div>
			{children && children}
		</div>
	)
}

export default ImgWithLoader
