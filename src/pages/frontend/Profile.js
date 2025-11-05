import { useOutletContext } from "react-router-dom";
import { Cookies } from 'react-cookie';
import { Fragment } from 'react'

function Profile() {
  let cookies = new Cookies()
  const [user] = useOutletContext();
  let isLogin = Boolean(cookies.get('auth'))

  return (
    <Fragment>
      {isLogin ?
        <div className="text-center p-5">Welcome : {user.firstname} {user.lastname}</div> :
        <div className="text-center p-5">Somthing went wrong</div>
      }
    </Fragment>
  )
}

export default Profile;