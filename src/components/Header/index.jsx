import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { HiOutlineSearch } from 'react-icons/hi'
import './index.css'

const Header = () => {
    const [searchInput, setSearchInput] = useState('')
    const navigate = useNavigate()
    const location = useLocation()

    const onChangeSearchInput = event => {
        setSearchInput(event.target.value)
    }

    const onKeyDownSearchInput = event => {
        if (event.key === 'Enter') {
            onClickSearch()
        }
    }

    const onClickSearch = () => {
        if (location.pathname === '/search') {
            if (searchInput !== '') {
                navigate(`/search?q=${searchInput}`)
            }
        } else {
            navigate('/search')
        }
    }

    const showSearchInput = location.pathname === '/search'

    return (
        <nav className="nav-header">
            <div className="nav-content">
                <div className="nav-controls-container">
                    <div>
                        <Link to="/" className='container'>
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772082040/Vector_6_jpydmt.png' />
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081966/Vector_2_w4wkjp.png' />
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081957/Vector_1_njhfp0.png' />
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081950/Vector_3_x9rejo.png' />
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081946/Vector_4_btrqyr.png' />
                            <img src='https://res.cloudinary.com/dvb2ogryy/image/upload/v1772081941/Vector_5_vhjxxi.png' />
                        </Link>
                    </div>
                    <ul className="nav-menu">
                        <Link to="/" className="nav-link">
                            <li className="nav-menu-item">Home</li>
                        </Link>
                        <Link to="/popular" className="nav-link">
                            <li className="nav-menu-item">Popular</li>
                        </Link>
                    </ul>
                </div>
                <div className="nav-actions-container">
                    {showSearchInput ? (
                        <div className="search-container">
                            <input
                                type="text"
                                className="search-input"
                                value={searchInput}
                                onChange={onChangeSearchInput}
                                onKeyDown={onKeyDownSearchInput}
                                placeholder="Search..."
                            />
                            <button
                                type="button"
                                className="search-button"
                                data-testid="searchButton"
                                onClick={onClickSearch}
                            >
                                <HiOutlineSearch className="search-icon" />
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            className="search-button"
                            data-testid="searchButton"
                            onClick={onClickSearch}
                        >
                            <HiOutlineSearch className="search-icon" />
                        </button>
                    )}
                    <Link to="/account">
                        <img
                            src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660477873/Movies%20App%20Logo/Avatar_p3eqt0.png"
                            alt="profile"
                            className="profile-logo"
                        />
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Header
