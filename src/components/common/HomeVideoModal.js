import { forwardRef, Fragment, useMemo, useRef } from 'react';
import DialogContent from '@mui/material/DialogContent';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';

const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
})

const HomeVideoModal = ({ open, handleClose, source, setSource }) => {
    const videoTag = useRef()

    useMemo(() => {
        if (open === true) {
            videoTag?.current?.play()
        } else {
            videoTag?.current?.pause();
            setSource('')
        }
        return true;
    }, [open])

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
                    {source !== "" &&
                        <video loop controls preload="auto" width="100%" height="100%" style={{ objectFit: 'cover' }} ref={videoTag} autoPlay={true}>
                            <source src={source} type="video/mp4" />
                        </video>
                    }
                </DialogContent>
            </Dialog>
        </Fragment>
    )
}
export default HomeVideoModal;