import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const Account = () => {
    const navigate = useNavigate()

    // Read username/password from localStorage
    const username = localStorage.getItem('movies_app_username') || 'User'
    const password = localStorage.getItem('movies_app_password') || ''

    const maskedPassword = '*'.repeat(password.length) || '********'

    const onClickLogout = () => {
        Cookies.remove('jwt_token')
        localStorage.removeItem('movies_app_username')
        localStorage.removeItem('movies_app_password')
        navigate('/login', { replace: true })
    }

    return (
        <div className="account-route-container">
            <Header />
            <div className="account-content-container">
                <h1 className="account-heading">Account</h1>
                <hr className="account-hr-line" />
                <div className="account-details-container">
                    <p className="account-label">Member ship</p>
                    <div className="account-info">
                        <p className="account-username">{username}@gmail.com</p>
                        <p className="account-password">Password : {maskedPassword}</p>
                    </div>
                </div>
                <hr className="account-hr-line" />
                <div className="account-details-container">
                    <p className="account-label">Plan details</p>
                    <div className="account-info">
                        <p className="account-plan">Premium</p>
                        <p className="account-quality">Ultra HD</p>
                    </div>
                </div>
                <hr className="account-hr-line" />
                <div className="logout-button-container">
                    <button type="button" className="logout-button" onClick={onClickLogout}>
                        Logout
                    </button>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Account
