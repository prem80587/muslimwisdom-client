import { forwardRef, Fragment, useMemo, useRef } from 'react';
import DialogContent from '@mui/material/DialogContent';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';

const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
})

const MarketingVideoModal = ({ open, handleClose }) => {
    const videoTag = useRef()

    useMemo(() => {
        open === true ? videoTag?.current?.play() : videoTag?.current?.pause();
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
                    <video loop controls preload="auto" width="100%" height="100%" style={{ objectFit: 'cover' }} ref={videoTag}>
                        <source src="https://storage.googleapis.com/wisdom-storage-image/Marketing%20Clip-Final%20Version-Antoni-23_3_2024.mp4" type="video/mp4" />
                    </video>
                </DialogContent>
            </Dialog>
        </Fragment>
    )
}
export default MarketingVideoModal;