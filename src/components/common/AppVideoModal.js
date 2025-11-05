import { forwardRef, Fragment, useMemo, useRef, useState } from 'react';
import DialogContent from '@mui/material/DialogContent';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';
import { useDispatch, useSelector } from 'react-redux';
import { HideAppModal } from '../../redux/slices/AppModelSlice';

const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
})

const AppVideoModal = () => {
    const videoTag = useRef()
    const dispatch = useDispatch()
    const [open, setOpen] = useState(false)
    const { modal } = useSelector(state => state.AppModelSlice)

    const handleClose = () => {
        setOpen(false)
        dispatch(HideAppModal(false))
    }

    useMemo(() => {
        if (modal === true) {
            setOpen(true);
            videoTag?.current?.play()
        } else {
            // setOpen(false);
            videoTag?.current?.pause()
        }
        return open;
    }, [modal])

    return (
        <Fragment>
            <Dialog
                open={open}
                keepMounted
                className="p-0"
                onClose={handleClose}
                TransitionComponent={Transition}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogContent className="p-0">
                    <video autoPlay={modal} loop controls preload="auto" className="w-100 h-100 object-fit-contain bg-[#363c3e] rounded" ref={videoTag}>
                        <source src="https://storage.googleapis.com/wisdom-frontend-bucket/_4906902952229655853.mp4" type="video/mp4" />
                    </video>
                </DialogContent>
            </Dialog>
        </Fragment>
    )
}
export default AppVideoModal;