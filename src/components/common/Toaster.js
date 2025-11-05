import { ToastContainer } from 'react-toastify';

const Toaster = () => {
    return (
        <ToastContainer autoClose={2000} theme="dark" closeonClick newestOnTop={true} />
    )
}

export default Toaster;