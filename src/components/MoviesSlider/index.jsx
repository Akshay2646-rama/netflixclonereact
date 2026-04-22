import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import './index.css'

const MoviesSlider = props => {
    const { moviesList } = props

    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
        ],
    }

    return (
        <div className="slider-container">
            <Slider {...settings}>
                {moviesList.map(movie => (
                    <div key={movie.id} className="movie-slide">
                        <Link to={`/movies/${movie.id}`}>
                            <img
                                src={movie.posterPath}
                                alt={movie.title}
                                className="movie-poster"
                            />
                        </Link>
                    </div>
                ))}
            </Slider>
        </div>
    )
}

export default MoviesSlider
