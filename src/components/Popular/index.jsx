import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import { Link } from 'react-router-dom'

import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    inProgress: 'IN_PROGRESS',
}

const Popular = () => {
    const [popularMovies, setPopularMovies] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

    useEffect(() => {
        getPopularMovies()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const getPopularMovies = async () => {
        setApiStatus(apiStatusConstants.inProgress)
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = 'https://apis.ccbp.in/movies-app/popular-movies'
        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
        }
        const response = await fetch(apiUrl, options)
        if (response.ok === true) {
            const data = await response.json()
            const updatedData = data.results.map(movie => ({
                id: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                backdropPath: movie.backdrop_path,
            }))
            setPopularMovies(updatedData)
            setApiStatus(apiStatusConstants.success)
        } else {
            setApiStatus(apiStatusConstants.failure)
        }
    }

    const renderFailureView = () => (
        <div className="popular-failure-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
                alt="failure view"
                className="popular-failure-image"
            />
            <p className="popular-failure-text">
                Something went wrong. Please try again
            </p>
            <button
                type="button"
                className="popular-try-again-button"
                onClick={getPopularMovies}
            >
                Try Again
            </button>
        </div>
    )

    const renderLoadingView = () => (
        <div className="popular-loader-container" data-testid="loader">
            <TailSpin color="#D81F26" height={50} width={50} />
        </div>
    )

    const renderSuccessView = () => {
        return (
            <ul className="popular-movies-list">
                {popularMovies.map(movie => (
                    <li key={movie.id} className="popular-movie-item">
                        <Link to={`/movies/${movie.id}`}>
                            <img
                                src={movie.posterPath}
                                alt={movie.title}
                                className="popular-movie-image"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        )
    }

    const renderPopularMovies = () => {
        switch (apiStatus) {
            case apiStatusConstants.success:
                return renderSuccessView()
            case apiStatusConstants.failure:
                return renderFailureView()
            case apiStatusConstants.inProgress:
                return renderLoadingView()
            default:
                return null
        }
    }

    return (
        <div className="popular-route-container">
            <Header />
            <div className="popular-content-container">
                {renderPopularMovies()}
            </div>
            <Footer />
        </div>
    )
}

export default Popular
