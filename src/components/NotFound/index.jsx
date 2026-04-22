import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => (
    <div className="not-found-container">
        <img
            src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
            alt="not found"
            className="not-found-image"
        />
        <h1 className="not-found-heading">Lost Your Way?</h1>
        <p className="not-found-text">
            we are sorry, the page you requested could not be found <br />
            Please go back to the homepage.
        </p>
        <Link to="/" className="not-found-link">
            <button type="button" className="go-to-home-button">
                Go to Home
            </button>
        </Link>
    </div>
)

export default NotFound
