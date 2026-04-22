import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { TailSpin } from 'react-loader-spinner'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const apiStatusConstants = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    inProgress: 'IN_PROGRESS',
}

const Search = () => {
    const [searchParams] = useSearchParams()
    const [searchResults, setSearchResults] = useState([])
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)

    // The query `q` comes from the Header component when search is triggered
    const searchInput = searchParams.get('q') || ''

    const getSearchResults = async () => {
        setApiStatus(apiStatusConstants.inProgress)
        const jwtToken = Cookies.get('jwt_token')
        const apiUrl = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`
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
            setSearchResults(updatedData)
            setApiStatus(apiStatusConstants.success)
        } else {
            setApiStatus(apiStatusConstants.failure)
        }
    }

    useEffect(() => {
        if (searchInput !== '') {
            getSearchResults()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchInput])

    const renderFailureView = () => (
        <div className="search-failure-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660451047/Movies%20App%20Logo/Failure_view_j9ozv1.png"
                alt="failure view"
                className="search-failure-image"
            />
            <p className="search-failure-text">
                Something went wrong. Please try again
            </p>
            <button
                type="button"
                className="search-try-again-button"
                onClick={getSearchResults}
            >
                Try Again
            </button>
        </div>
    )

    const renderLoadingView = () => (
        <div className="search-loader-container" data-testid="loader">
            <TailSpin color="#D81F26" height={50} width={50} />
        </div>
    )

    const renderNoResultsView = () => (
        <div className="search-no-results-view-container">
            <img
                src="https://res.cloudinary.com/dkbxi5qts/image/upload/v1660153718/Movies%20App%20Logo/Group_7394_uuzwub.png"
                alt="no movies"
                className="search-no-results-image"
            />
            <p className="search-no-results-text">
                Your search for {searchInput} did not find any matches.
            </p>
        </div>
    )

    const renderSuccessView = () => {
        if (searchResults.length === 0) {
            return renderNoResultsView()
        }

        return (
            <ul className="search-movies-list">
                {searchResults.map(movie => (
                    <li key={movie.id} className="search-movie-item">
                        <Link to={`/movies/${movie.id}`}>
                            <img
                                src={movie.posterPath}
                                alt={movie.title}
                                className="search-movie-image"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        )
    }

    const renderSearchMovies = () => {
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
        <div className="search-route-container">
            <Header />
            <div className="search-content-container">
                {renderSearchMovies()}
            </div>
            <Footer />
        </div>
    )
}

export default Search
