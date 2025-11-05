import { BASEURL, headers, checktoken }  from '../../utils/helper';
import { useLocation, useNavigate } from 'react-router-dom';
import React, { Fragment, useEffect, useState } from "react";
import Loader from '../../components/common/Loader';
import axios from 'axios';

const Success = ()=>{
    const navigate = useNavigate();
    const location = useLocation();
    const [spinner, setSpinner] = useState(true);
    const searchParams = new URLSearchParams(location.search);
    const payment_intent = searchParams.get('session_id');

    const paymentSuccess = () => {
        axios.post(`${BASEURL}/admin/payment/link/success`,{payment_intent:payment_intent},{
        headers: headers()
        }).then((res)=>{
            if(res.data.success === true){
                window.location.href = window.location.origin+'/user';
            }
        }).catch((err)=>{
            checktoken(err);
            setSpinner(false)
        })
    }

    
  useEffect(() => {
    paymentSuccess();
  }, []);

  return (
        <Fragment>
            { (spinner === true) &&<Loader/>}
            <h1 className="success-h1">Success</h1>
        </Fragment>
    )
}

export default Success;