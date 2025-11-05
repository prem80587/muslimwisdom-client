// import { MutatingDots } from 'react-loader-spinner'
import Logo from '../../assets/images/logo.png'
import { Typography } from '@mui/material';

const Loader = () => {
    return (
        <div className="position-fixed top-0 bottom-0 start-0 end-0 d-grid align-items-center justify-content-center loadar-div bg-white" style={{ zIndex: 999 }}>
            <div className="flex justify-center flex-col">
                <div className="text-center">
                    <img className='zoom-in-zoom-out' src={Logo} style={{ borderRadius: '50%' }} width={80} height={80} alt="img" />
                </div>
                <Typography component="p" className="text-4xl text-center font-semibold ff-jost p-7 text-nowrap">Muslimwisdom</Typography>
            </div>
        </div>
        // <div className='position-fixed top-0 bottom-0 start-0 end-0 bg-white d-flex align-items-center justify-content-center' style={{ zIndex: '99999' }}>
        //     <MutatingDots
        //         height="100"
        //         width="100"
        //         color="#036"
        //         secondaryColor='#036'
        //         radius='12.5'
        //         ariaLabel="mutating-dots-loading"
        //         wrapperStyle={{}}
        //         wrapperClass=""
        //         visible={true}
        //     />
        // </div>
    )
}

export default Loader;