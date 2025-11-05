import { Link, useLocation } from 'react-router-dom'
import { Nav } from 'react-bootstrap'
import { Fragment } from 'react'
import { Container } from '@mui/material';

function Header() {
  const { pathname } = useLocation();

  return (
    <Fragment>
      <header className='border-top'>
        <div className="user-header py-2 text-white">
          <Container>
            <div className="d-flex align-items-center">
              <Nav className="my-1 user-header-ul" as="ul">
                <Link className={`nav-link cus-nav-link me-2 ${pathname === '/user' && 'active'}`} to="/user">My Wisdom Home</Link>
                <Link className={`nav-link cus-nav-link me-2 ${pathname === '/user/playlist/default' && 'active'}`} to="/user/playlist/default">Playlists</Link>
                <Link className={`nav-link cus-nav-link me-2 ${pathname === '/user/playlists/watch-history' && 'active'}`} to="/user/playlists/watch-history">Watch History</Link>
                <a className={`nav-link cus-nav-link me-2`} href="#ContinueWathing">Continue Watching</a>
              </Nav>
            </div>
          </Container>
        </div>
      </header>
    </Fragment>
  )
}

export default Header;