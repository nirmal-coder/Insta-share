import {useState, useContext} from 'react'
import {MdCancel} from 'react-icons/md'
import {FaSearch} from 'react-icons/fa'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {IoMenuOutline} from 'react-icons/io5'
import {SearchContext} from '../../context'

import './index.css'

const Navbar = props => {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const {handleSearch, setSearchInput, searchInput} = useContext(SearchContext)

  const handleShowSearch = () => {
    setShowSearch(true)
    setIsNavOpen(false)
  }

  const handleNavIcon = () => {
    setShowSearch(false)
    setIsNavOpen(true)
  }

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    props.history.replace('/login')
  }

  const {location} = props
  const {pathname} = location

  return (
    <>
      <nav className="navContainer nav-sm">
        <div className="website_logo">
          <Link to="/">
            <img
              src="https://res.cloudinary.com/doov17zaw/image/upload/v1736835089/Insta%20Share%20React-mini-project/Insta_share_logo_s3u8we.png"
              alt="website logo"
            />
          </Link>
          <h1>Insta Share</h1>
        </div>
        <IoMenuOutline className="nav_icon" onClick={handleNavIcon} />
      </nav>

      {isNavOpen && (
        <ul className="Nav_items_sm">
          <li>
            <Link to="/" className={`${pathname === '/' && 'activeLink'}`}>
              Home
            </Link>
          </li>

          <li onClick={handleShowSearch}>Search</li>
          <li>
            <Link
              to="/my-profile"
              className={`${pathname === '/my-profile' && 'activeLink'}`}
            >
              Profile
            </Link>
          </li>
          <button type="button" className="logout_btn" onClick={handleLogout}>
            Logout
          </button>
          <MdCancel
            className="close_icon"
            onClick={() => {
              setIsNavOpen(false)
              setShowSearch(false)
            }}
          />
        </ul>
      )}
      {showSearch && (
        <div className="search_container">
          <input
            type="search"
            placeholder="Search Caption"
            onChange={e => setSearchInput(e.target.value)}
            value={searchInput}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button
            type="button"
            testid="searchIcon"
            className="search_icon"
            onClick={handleSearch}
          >
            <FaSearch />
          </button>
        </div>
      )}

      <div className="navLg">
        <nav className="navContainer_lg">
          <div className="website_logo_lg">
            <Link to="/">
              <img
                src="https://res.cloudinary.com/doov17zaw/image/upload/v1736835089/Insta%20Share%20React-mini-project/Insta_share_logo_s3u8we.png"
                alt="website logo"
              />
            </Link>
            <h1>Insta Share</h1>
          </div>
          <ul className="Nav_items_lg">
            <li className="search_container_lg">
              <input
                type="search"
                placeholder="Search Caption"
                onChange={e => setSearchInput(e.target.value)}
                value={searchInput}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
              <button
                type="button"
                testid="searchIcon"
                className="search_icon_lg"
                onClick={handleSearch}
              >
                <FaSearch />
              </button>
            </li>
            <li>
              <Link to="/" className={`${pathname === '/' && 'activeLink'}`}>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/my-profile"
                className={`${pathname === '/my-profile' && 'activeLink'}`}
              >
                Profile
              </Link>
            </li>
            <button type="button" className="logout_btn" onClick={handleLogout}>
              Logout
            </button>
          </ul>
        </nav>
      </div>
    </>
  )
}

export default withRouter(Navbar)
