import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'

import './index.css'

const Header = props => {
  const logoutTriggered = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <>
      <div className="navbar-container desktop-view">
        <Link className="nav-items" to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="navbar-logo"
          />
        </Link>

        <div className="header-sections">
          <Link className="nav-items" to="/">
            <p>Home</p>
          </Link>
          <Link className="nav-items" to="/jobs">
            <p>Jobs</p>
          </Link>
        </div>
        <button type="button" className="logout-btn" onClick={logoutTriggered}>
          Logout
        </button>
      </div>
      <div className="navbar-container mobile-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="navbar-logo"
        />
        <ul className="icons-container">
          <li>
            <Link className="nav-items" to="/">
              <AiFillHome className="icon" />
            </Link>
          </li>
          <li>
            <Link className="nav-items" to="/jobs">
              <BsBriefcaseFill className="icon" />
            </Link>
          </li>
          <li>
            <button
              type="button"
              className="mobile-btn"
              onClick={logoutTriggered}
            >
              <FiLogOut className="icon" />
            </button>
          </li>
        </ul>
      </div>
    </>
  )
}

export default withRouter(Header)
