import React, { useEffect, useRef, useState } from 'react'
import styles from './VIdeos.module.css'
import IframeModal from '../../../Ui/IframeModal/IframeModal'
import work from '../../../../pages/api/3dwork'
import ImgWithLoader from '../../../Ui/ImgWithLoader/ImgWithLoader'
import Modal from '../../../Ui/Modal/Modal'
import Loader from '../../../Ui/Loader/Loader'
import { lockScroll, unlockScroll } from '../../../../utils/scrollLock'

const VIdeos = ({ topBar }) => {
	const [modal, setmodal] = useState(false)
	const [video_id, setvideo_id] = useState('')
	const [image, setimage] = useState('')
	const [type, settype] = useState('')
	const [imageType, setimageType] = useState([])
	const [loading, setloading] = useState(false)
	const modalRef = useRef(null)

	if (typeof window !== 'undefined') {
		document.body.addEventListener('mousedown', (e) => {
			e.stopPropagation()
			if (modal) {
				if (!modalRef?.current?.contains(e.target)) {
					setmodal(false)
					unlockScroll()
				}
			} else return
		})
	}

	return (
		<div className='inner-sec-p'>
			{type === 'video' ? (
				<IframeModal modal={modal} setmodal={setmodal} videoId={video_id} />
			) : (
				<Modal modal={modal} setmodal={setmodal} modalType={'video'} loading={loading} className={imageType?.length === 0 ? undefined : styles.overflow}>
					{loading ? (
						<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
							<Loader />
						</div>
					) : (
						<div ref={modalRef}>
							{imageType?.length === 0 ? (
								<ImgWithLoader className={styles.image_wrapper} src={image} width={1200} height={690} alt={''} />
							) : (
								imageType?.map((image, index) => {
									return (
										<div key={index} style={{ padding: '0 0 5rem 0' }}>
											<ImgWithLoader className={styles.image_wrapper} src={image} width={1200} height={690} alt={''} />
										</div>
									)
								})
							)}
						</div>
					)}
				</Modal>
			)}
			<div className={styles.wrapper}>
				{work?.map((work) => {
					const { type, video_id, image, id, thumbnail, image_type, images } = work
					return topBar === 'All' ? (
						<div style={{ cursor: 'zoom-in' }} key={id}>
							<ImgWithLoader
								className={styles.image_wrapper}
								src={image_type === 'vimeo' ? thumbnail : image}
								width={image_type === 'vimeo' ? 640 : 1920}
								height={image_type === 'vimeo' ? 360 : 1080}
								alt={''}
								onClick={() => {
									setloading(true)
									settype(image_type === 'vimeo' ? 'video' : 'image')
									image_type === 'vimeo' ? setvideo_id(video_id) : setimage(image)
									setimageType(images !== undefined ? images : [])
									setmodal(true)
									lockScroll()
									setTimeout(() => {
										setloading(false)
									}, 1000)
								}}
							/>
						</div>
					) : (
						type?.includes(topBar) && (
							<div style={{ cursor: 'zoom-in' }} key={id}>
								<ImgWithLoader
									className={styles.image_wrapper}
									src={image_type === 'vimeo' ? thumbnail : image}
									width={image_type === 'vimeo' ? 640 : 1920}
									height={image_type === 'vimeo' ? 360 : 1080}
									alt={''}
									onClick={() => {
										setloading(true)
										settype(image_type === 'vimeo' ? 'video' : 'image')
										image_type === 'vimeo' ? setvideo_id(video_id) : setimage(image)
										setimageType(images !== undefined ? 'multiple' : 'single')
										setmodal(true)
										lockScroll()
										setTimeout(() => {
											setloading(false)
										}, 1000)
									}}
								/>
							</div>
						)
					)
				})}
			</div>
		</div>
	)
}

export default VIdeos
