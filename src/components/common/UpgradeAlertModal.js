import DialogContentText from '@mui/material/DialogContentText';
import { forwardRef, Fragment, useMemo, useState } from 'react';
import { hideModal } from '../../redux/slices/ModalSlice';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { useDispatch, useSelector } from 'react-redux';
import DialogTitle from '@mui/material/DialogTitle';
import { useNavigate } from 'react-router-dom';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Slide from '@mui/material/Slide';

const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
})

const UpgradeAlertModal = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const modal = useSelector(state => state.ModalSlice)
    const { data: trial } = useSelector(state => state.IsTrialSlice)

    const handleClose = () => {
        dispatch(hideModal(false));
    };

    const redirectOnMembership = () => {
        dispatch(hideModal(false));
        navigate('/membership')
    };

    useMemo(() => {
        setOpen(modal);
    }, [modal]);

    return (
        <Fragment>
            <Dialog
                maxWidth={'sm'}
                fullWidth
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle className="text-center">{"Oops"}</DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-slide-description" className="text-center">
                        Become a member to enjoy the content.
                    </DialogContentText>
                </DialogContent>
                <DialogActions className="justify-content-center">
                    {/* <Button className="primary-blue-btn ff-lato" onClick={handleClose}>Okay</Button> */}
                    <Button className="primary-blue-btn ff-lato" onClick={() => { redirectOnMembership() }}>{trial?.isTrial === true ? 'Upgrade Plan' : 'Start Your Free trial'}</Button>
                </DialogActions>
            </Dialog>
        </Fragment>
    )
}
export default UpgradeAlertModal;