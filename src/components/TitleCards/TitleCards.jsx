import React, { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import { Link } from 'react-router-dom'

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([])
  const cardsRef = useRef()

  const handleWheel = (event) => {
    event.preventDefault()
    if (cardsRef.current) {
      cardsRef.current.scrollBy({ left: event.deltaY, behavior: "smooth" })
    }
  }

  useEffect(() => {
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjRkMTBiYzllYzQ0OTUwNmE3MjA2ZDU4YmQyODVhMyIsIm5iZiI6MTc1Nzc3Njc1My42NzI5OTk5LCJzdWIiOiI2OGM1OGI3MWI5YjMxZWUwNmRhYTNkMzgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.O98MlDwUzBTd_JAv1ExDBeW0JB3vGM7S6Ir8-qWOal4`
      }
    }

    fetch(
      `https://api.themoviedb.org/3/movie/${category || "now_playing"}?language=en-US&page=1`,
      options
    )
      .then(res => res.json())
      .then(data => setApiData(data.results || []))
      .catch(err => console.error(err))

    const currentRef = cardsRef.current
    if (currentRef) {
      currentRef.addEventListener('wheel', handleWheel, { passive: false })
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener('wheel', handleWheel)
      }
    }
  }, [category])

  return (
    <div className='titlecards'>
      <div className='title-cards'>
        <h2>{title || "Popular on Netflix"}</h2>
        <div className="card-list" ref={cardsRef}>
          {apiData.length > 0 ? (
            apiData.map((card, index) => (
              <Link to={`/player/${card.id}`} className="card" key={index}>
                {card.backdrop_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500/${card.backdrop_path}`}
                    alt={`${card.title || card.original_title} poster`}
                  />
                ) : (
                  <div className="card-placeholder">No Image</div>
                )}
                <p>{card.title || card.original_title}</p>
              </Link>
            ))
          ) : (
            <p className="no-results">Nenhum resultado encontrado</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TitleCards
