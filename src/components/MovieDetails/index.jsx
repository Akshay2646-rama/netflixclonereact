import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import { format } from 'date-fns'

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

const MovieDetails = () => {
    const { id } = useParams()
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
    const [movieDetails, setMovieDetails] = useState({})
    const [similarMovies, setSimilarMovies] = useState([])

    useEffect(() => {
        getMovieDetails()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id])

    const getMovieDetails = async () => {
        setApiStatus(apiStatusConstants.inProgress)
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = `https://apis.ccbp.in/movies-app/movies/${id}`
        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
            method: 'GET',
        }
        const response = await fetch(apiUrl, options)
        if (response.ok === true) {
            const data = await response.json()
            const fetchedMovieDetails = data.movie_details
            const formattedSimilarMovies = fetchedMovieDetails.similar_movies.map(
                movie => ({
                    id: movie.id,
                    posterPath: movie.poster_path,
                    title: movie.title,
                }),
            )
            const formattedMovieDetails = {
                adult: fetchedMovieDetails.adult,
                backdropPath: fetchedMovieDetails.backdrop_path,
                budget: fetchedMovieDetails.budget,
                genres: fetchedMovieDetails.genres.map(each => ({
                    id: each.id,
                    name: each.name,
                })),
                id: fetchedMovieDetails.id,
                overview: fetchedMovieDetails.overview,
                posterPath: fetchedMovieDetails.poster_path,
                releaseDate: fetchedMovieDetails.release_date,
                runtime: fetchedMovieDetails.runtime,
                similarMovies: formattedSimilarMovies,
                spokenLanguages: fetchedMovieDetails.spoken_languages.map(each => ({
                    id: each.id,
                    englishName: each.english_name,
                })),
                title: fetchedMovieDetails.title,
                voteAverage: fetchedMovieDetails.vote_average,
                voteCount: fetchedMovieDetails.vote_count,
            }

            setMovieDetails(formattedMovieDetails)
            setSimilarMovies(formattedSimilarMovies)
            setApiStatus(apiStatusConstants.success)
        } else {
            setApiStatus(apiStatusConstants.failure)
        }
    }

    const renderFailureView = () => (
        <div className="movie-details-failure-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
                alt="failure view"
                className="failure-image"
            />
            <p className="failure-text">Something went wrong. Please try again</p>
            <button
                type="button"
                className="try-again-button"
                onClick={getMovieDetails}
            >
                Try Again
            </button>
        </div>
    )

    const renderLoadingView = () => (
        <div className="movie-details-loader-container" data-testid="loader">
            <TailSpin color="#D81F26" height={50} width={50} />
        </div>
    )

    const renderSuccessView = () => {
        const {
            title,
            adult,
            runtime,
            releaseDate,
            overview,
            backdropPath,
            genres,
            spokenLanguages,
            voteCount,
            voteAverage,
            budget,
        } = movieDetails

        const hours = Math.floor(runtime / 60)
        const minutes = runtime % 60
        const duration = `${hours}h ${minutes}m`
        const censorRating = adult ? 'A' : 'U/A'
        const releaseYear = new Date(releaseDate).getFullYear()

        let formattedDate = ''
        if (releaseDate !== undefined) {
            formattedDate = format(new Date(releaseDate), 'do MMMM yyyy')
        }

        return (
            <>
                <div
                    className="movie-details-hero-section"
                    style={{ backgroundImage: `url(${backdropPath})` }}
                >
                    <Header />
                    <div className="movie-details-hero-content">
                        <h1 className="movie-title">{title}</h1>
                        <div className="movie-meta-info">
                            <p className="movie-runtime">{duration}</p>
                            <p className="movie-censor">{censorRating}</p>
                            <p className="movie-release-year">{releaseYear}</p>
                        </div>
                        <p className="movie-overview">{overview}</p>
                        <button type="button" className="play-button">
                            Play
                        </button>
                    </div>
                </div>

                <div className="movie-details-additional-info-container">
                    <div className="movie-info-section">
                        <h1 className="movie-info-heading">Genres</h1>
                        <ul className="movie-info-list">
                            {genres.map(genre => (
                                <li key={genre.id} className="movie-info-item">
                                    <p className="movie-info-text">{genre.name}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="movie-info-section">
                        <h1 className="movie-info-heading">Audio Available</h1>
                        <ul className="movie-info-list">
                            {spokenLanguages.map(lang => (
                                <li key={lang.id} className="movie-info-item">
                                    <p className="movie-info-text">{lang.englishName}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="movie-info-section">
                        <h1 className="movie-info-heading">Rating Count</h1>
                        <p className="movie-info-text">{voteCount}</p>
                        <h1 className="movie-info-heading rating-avg-heading">
                            Rating Average
                        </h1>
                        <p className="movie-info-text">{voteAverage}</p>
                    </div>
                    <div className="movie-info-section">
                        <h1 className="movie-info-heading">Budget</h1>
                        <p className="movie-info-text">{budget}</p>
                        <h1 className="movie-info-heading rating-avg-heading">
                            Release Date
                        </h1>
                        <p className="movie-info-text">{formattedDate}</p>
                    </div>
                </div>

                <div className="similar-movies-container">
                    <h1 className="similar-movies-heading">More like this</h1>
                    <ul className="similar-movies-list">
                        {similarMovies.map(movie => (
                            <li key={movie.id} className="similar-movie-item">
                                <img
                                    src={movie.posterPath}
                                    alt={movie.title}
                                    className="similar-movie-image"
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </>
        )
    }

    const renderMovieDetails = () => {
        switch (apiStatus) {
            case apiStatusConstants.success:
                return renderSuccessView()
            case apiStatusConstants.failure:
                return renderFailureView()
            case apiStatusConstants.inProgress:
                return (
                    <>
                        <Header />
                        {renderLoadingView()}
                    </>
                )
            default:
                return null
        }
    }

    return (
        <div className="movie-details-route-container">
            {renderMovieDetails()}
            <Footer />
        </div>
    )
}

export default MovieDetails
