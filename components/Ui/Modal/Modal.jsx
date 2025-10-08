import React from 'react'
import styles from './Modal.module.css'
import { unlockScroll } from '../../../utils/scrollLock'

const Modal = ({ modal, setmodal, children, modalType, loading, className }) => {
	return (
		<div className={`${styles.modal_container} modal-bg transition ${modal ? 'show-bd' : 'hide-bd'} ${modalType === 'video' && styles.stack_modal} ${className}`}>
			<div className={`${styles.inner_wrapper} ${modalType !== 'video' ? 'white-bg' : undefined} transition modal-wrapper`} style={{ opacity: modal ? 1 : 0 }}>
				{!loading && (
					<div className={`${styles.modal_cls_wrapper} black-bg full-radius transition`} onClick={() => (setmodal(false), unlockScroll())}>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--white)'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
						</svg>
					</div>
				)}

				<div className={`${styles.modal_wrapper} transition `}>{children}</div>
			</div>
		</div>
	)
}

export default Modal
