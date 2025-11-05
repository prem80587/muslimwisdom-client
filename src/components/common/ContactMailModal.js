import { DialogContent, DialogTitle, Button } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AttachEmailIcon from '@mui/icons-material/AttachEmail';
import { BASEURL, checktoken } from '../../utils/helper';
import { forwardRef, Fragment, useState } from 'react';
import ButtonSpinner from '../frontend/ButtonSpinner';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';
import { Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Toaster from './Toaster';
import axios from 'axios';

const Transition = forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
})

const ContactMailModal = ({ open, handleClose }) => {
    const [name, setName] = useState('')
    const [link, setLink] = useState('')
    const [file, setFile] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [subject, setSubject] = useState('')
    const [spinner, setSpinner] = useState(false)

    const SendContactMail = (e) => {
        setSpinner(true);
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('link', link);
        formData.append('file', file);
        formData.append('subject', subject);
        formData.append('message', message);
        axios.post(`${BASEURL}/contact/mail`, formData).then((res) => {
            if (res.data.success === true) {
                toast.success(res.data.msg);
                setSpinner(false);
                setName('')
                setEmail('')
                setMessage('')
                handleClose();
            }
        }).catch((err) => {
            checktoken(err)
            setSpinner(false);
            if (err.response.data.error !== undefined) {
                toast.error(err.response.data.error);
            }
        })
    }

    return (
        <Fragment>
            <Toaster />
            <Dialog
                maxWidth={'sm'}
                fullWidth
                open={open}
                keepMounted
                onClose={handleClose}
                TransitionComponent={Transition}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle>Send us an email</DialogTitle>
                <DialogContent>
                    <Form onSubmit={SendContactMail}>
                        <Form.Group className='input-field mb-3'>
                            <Form.Control type="text" name="name" className="custom-field" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
                        </Form.Group>
                        <Form.Group className='input-field mb-3'>
                            <Form.Control type="text" name="email" className="custom-field" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </Form.Group>
                        <Form.Group className='input-field mb-3'>
                            <Form.Control type="text" name="email" className="custom-field" placeholder="Enter subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                        </Form.Group>
                        <Form.Group className='input-field mb-3'>
                            <Form.Control type="text" name="email" className="custom-field" placeholder="Enter link" value={link} onChange={(e) => setLink(e.target.value)} />
                        </Form.Group>
                        <Form.Group className='input-field mb-3'>
                            <div className="file-input position-relative w-100 me-1">
                                <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png, .docx' onChange={(e) => { setFile(e.target.files[0]); e.target.value = ''; }} />
                                <label className="file-input__label" htmlFor="file-input">
                                    <CloudUploadIcon />
                                    <span>Upload File</span>
                                </label>
                            </div>
                            <Form.Text className="text-center d-block font-bold" muted>Supported Files: PNG, JPEG, JPG, DOC, DOCX</Form.Text>
                        </Form.Group>
                        <Form.Group className='input-field mb-3'>
                            <Form.Control as={'textarea'} type="text" name="name" className="custom-field" placeholder="Enter message" value={message} onChange={(e) => setMessage(e.target.value)} />
                        </Form.Group>
                        <Form.Group className='input-field text-center'>
                            <Button type="submit" className="primary-blue-btn ff-lato me-2"><AttachEmailIcon className='me-2' /> Send Email {spinner === true && <ButtonSpinner />}</Button>
                        </Form.Group>
                    </Form>
                </DialogContent>
            </Dialog>
        </Fragment>
    )
}

export default ContactMailModal;