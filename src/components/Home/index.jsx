import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'

import Header from '../Header'
import Footer from '../Footer'
import MoviesSlider from '../MoviesSlider'

import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    inProgress: 'IN_PROGRESS',
}

const Home = () => {
    const [trendingMovies, setTrendingMovies] = useState([])
    const [trendingApiStatus, setTrendingApiStatus] = useState(apiStatusConstants.initial)
    const [originalsMovies, setOriginalsMovies] = useState([])
    const [originalsApiStatus, setOriginalsApiStatus] = useState(apiStatusConstants.initial)
    const [randomMovie, setRandomMovie] = useState(null)

    useEffect(() => {
        getTrendingMovies()
        getOriginalsMovies()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const getTrendingMovies = async () => {
        setTrendingApiStatus(apiStatusConstants.inProgress)
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = 'https://apis.ccbp.in/movies-app/trending-movies'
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
                overview: movie.overview,
            }))
            setTrendingMovies(updatedData)
            setTrendingApiStatus(apiStatusConstants.success)
        } else {
            setTrendingApiStatus(apiStatusConstants.failure)
        }
    }

    const getOriginalsMovies = async () => {
        setOriginalsApiStatus(apiStatusConstants.inProgress)
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = 'https://apis.ccbp.in/movies-app/originals'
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
                overview: movie.overview,
            }))

            const random = updatedData[Math.floor(Math.random() * updatedData.length)]

            setOriginalsMovies(updatedData)
            setOriginalsApiStatus(apiStatusConstants.success)
            setRandomMovie(random)
        } else {
            setOriginalsApiStatus(apiStatusConstants.failure)
        }
    }

    const renderTrendingFailureView = () => (
        <div className="failure-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
                alt="failure view"
                className="failure-image"
            />
            <p className="failure-text">Something went wrong. Please try again</p>
            <button
                type="button"
                className="try-again-button"
                onClick={getTrendingMovies}
            >
                Try Again
            </button>
        </div>
    )

    const renderOriginalsFailureView = () => (
        <div className="failure-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
                alt="failure view"
                className="failure-image"
            />
            <p className="failure-text">Something went wrong. Please try again</p>
            <button
                type="button"
                className="try-again-button"
                onClick={getOriginalsMovies}
            >
                Try Again
            </button>
        </div>
    )

    const renderLoadingView = () => (
        <div className="loader-container" data-testid="loader">
            <TailSpin color="#D81F26" height={50} width={50} />
        </div>
    )

    const renderTrendingSuccessView = () => {
        return <MoviesSlider moviesList={trendingMovies} />
    }

    const renderOriginalsSuccessView = () => {
        return <MoviesSlider moviesList={originalsMovies} />
    }

    const renderTrendingMovies = () => {
        switch (trendingApiStatus) {
            case apiStatusConstants.success:
                return renderTrendingSuccessView()
            case apiStatusConstants.failure:
                return renderTrendingFailureView()
            case apiStatusConstants.inProgress:
                return renderLoadingView()
            default:
                return null
        }
    }

    const renderOriginalsMoviesView = () => {
        switch (originalsApiStatus) {
            case apiStatusConstants.success:
                return renderOriginalsSuccessView()
            case apiStatusConstants.failure:
                return renderOriginalsFailureView()
            case apiStatusConstants.inProgress:
                return renderLoadingView()
            default:
                return null
        }
    }

    const randomMovieBackdrop = randomMovie ? randomMovie.backdropPath : ''
    const randomMovieTitle = randomMovie ? randomMovie.title : ''
    const randomMovieOverview = randomMovie ? randomMovie.overview : ''

    return (
        <div className="home-route-container">
            <div
                className="home-header-poster-container"
                style={randomMovieBackdrop ? { backgroundImage: `url(${randomMovieBackdrop})` } : {}}
            >
                <Header />
                {originalsApiStatus === apiStatusConstants.success && randomMovie && (
                    <div className="random-movie-details">
                        <h1 className="random-movie-title">{randomMovieTitle}</h1>
                        <h1 className="random-movie-overview">{randomMovieOverview}</h1>
                        <button type="button" className="play-button">
                            Play
                        </button>
                    </div>
                )}
                {originalsApiStatus === apiStatusConstants.inProgress && renderLoadingView()}
                {originalsApiStatus === apiStatusConstants.failure && renderOriginalsFailureView()}
            </div>

            <div className="content-container">
                <h1 className="list-heading">Trending Now</h1>
                {renderTrendingMovies()}

                <h1 className="list-heading">Originals</h1>
                {renderOriginalsMoviesView()}
            </div>

            <Footer />
        </div>
    )
}

export default Home
