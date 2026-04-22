import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showSubmitError, setShowSubmitError] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    const navigate = useNavigate()

    // Redirect if already logged in
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
        return <Navigate to="/" replace />
    }

    const onChangeUsername = event => {
        setUsername(event.target.value)
    }

    const onChangePassword = event => {
        setPassword(event.target.value)
    }

    const onSubmitSuccess = jwtToken => {
        Cookies.set('jwt_token', jwtToken, {
            expires: 30,
            path: '/',
        })
        localStorage.setItem('movies_app_username', username)
        localStorage.setItem('movies_app_password', password)
        navigate('/', { replace: true })
    }

    const onSubmitFailure = errorMsg => {
        setShowSubmitError(true)
        setErrorMsg(errorMsg)
    }

    const submitForm = async event => {
        event.preventDefault()
        const userDetails = { username, password }
        const url = 'https://apis.ccbp.in/login'
        const options = {
            method: 'POST',
            body: JSON.stringify(userDetails),
        }

        try {
            const response = await fetch(url, options)
            const data = await response.json()
            if (response.ok === true) {
                onSubmitSuccess(data.jwt_token)
            } else {
                onSubmitFailure(data.error_msg)
            }
        } catch (e) {
            console.error(e)
            onSubmitFailure("Something went wrong. Please try again later.")
        }
    }

    return (
        <div className="login-form-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660477174/Movies%20App%20Logo/Group_7399_u0ntm6.png"
                className="login-website-logo"
                alt="login website logo"
            />
            <div className="responsive-container">
                <form className="form-container" onSubmit={submitForm}>
                    <h1 className="login-heading">Login</h1>
                    <div className="input-container">
                        <label className="input-label" htmlFor="username">
                            USERNAME
                        </label>
                        <input
                            type="text"
                            id="username"
                            className="username-input-field"
                            value={username}
                            onChange={onChangeUsername}
                            placeholder="Username"
                        />
                    </div>
                    <div className="input-container">
                        <label className="input-label" htmlFor="password">
                            PASSWORD
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="password-input-field"
                            value={password}
                            onChange={onChangePassword}
                            placeholder="Password"
                        />
                    </div>
                    {showSubmitError && <p className="error-message">{errorMsg}</p>}
                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login
