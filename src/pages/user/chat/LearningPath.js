import demo from '../../../assets/images/demo.jpg'
import { Container } from '@mui/material';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function LearningPath() {
  const navigate = useNavigate()
  const user = useSelector(state => state.AuthSlice)
  const totalwords = useSelector(state => state.WordCountSlice)

  useEffect(() => {
    const userplan = user?.currentplan?.plankey;
    const userstatus = user?.currentplan?.status;
    if (!user?.currentplan) {
      navigate('/user/chat/outside')
    } else if (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual') {
      navigate('/user/chat/outside')
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
      navigate('/user/chat/outside')
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
      navigate('/user/chat/outside')
    }
  }, [])

  return (
    <div id="LearningPath">
      <Container>
        <div className="py-2">
          <img className="w-100 h-100 object-fit-contain" style={{ maxHeight: "400px" }} src={demo} alt="img" />
        </div>
        <div className="page-notfound">
          <p className="text-center fs-1" style={{ color: "#003366" }}>Learning Path</p>
          <h1 className="text-center" style={{ color: "#003366" }}>Coming soon</h1>
        </div>
      </Container>
    </div>
  )
}

export default LearningPath;