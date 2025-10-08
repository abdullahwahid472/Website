const lockScroll = () => {
	if (document !== 'undefined') {
		document.body.style.overflowY = 'hidden'
	}
}

const unlockScroll = () => {
	if (document !== 'undefined') {
		document.body.style.overflowY = 'initial'
	}
}

export { lockScroll, unlockScroll }
