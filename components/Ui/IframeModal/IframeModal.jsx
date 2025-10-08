import React, { useEffect, useRef, useState } from 'react'
import styles from './IframeModal.module.css'
import IframeWithLoader from '../IframeWithLoader/IframeWithLoader'
import Loader from '../Loader/Loader'

const IframeModal = ({ videoId, modal, setmodal }) => {
	const [loading, setloading] = useState(true)
	const modalRef = useRef(null)
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			e.stopPropagation()
			if (modal) {
				if (!modalRef?.current?.contains(e.target)) {
					setmodal(false)
				}
			} else return
		})
	}

	useEffect(() => {
		setloading(true)
		setTimeout(() => {
			setloading(false)
		}, 1000)
	}, [modal])

	return (
		<div className={`${styles.modal_wrapper} transition ${modal ? 'show-bd' : 'hide-bd'}`}>
			<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)' className='size-6' onClick={() => setmodal(false)}>
				<path strokeLinecap='round' strokeLinejoin='round' d='m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z' />
			</svg>
			{loading ? (
				<div style={{ display: 'flex', alignContent: 'center', justifyContent: 'center' }}>
					<Loader />
				</div>
			) : (
				<div className={`radius ${styles.inner_wrapper}`} ref={modalRef}>
					<div className={`${styles.video_wrapper}`}>
						<IframeWithLoader src={`https://player.vimeo.com/video/${videoId}`} title={'my work'} />
					</div>
				</div>
			)}
		</div>
	)
}

export default IframeModal
