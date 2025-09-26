import React, { useEffect, useState } from "react";
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams, useNavigate } from "react-router-dom";

const Player = () => {

  const {id} = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    type: "",
    published_at: "",
    typeof: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjRkMTBiYzllYzQ0OTUwNmE3MjA2ZDU4YmQyODVhMyIsIm5iZiI6MTc1Nzc3Njc1My42NzI5OTk5LCJzdWIiOiI2OGM1OGI3MWI5YjMxZWUwNmRhYTNkMzgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.O98MlDwUzBTd_JAv1ExDBeW0JB3vGM7S6Ir8-qWOal4'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  }, [])


  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={() => navigate(-2)}/>
      <iframe width='90%' height='90%'
      src = {'https://www.youtube.com/embed/' + apiData.key}
      title='trailer' frameborder='0' allowFullScreen></iframe>

      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player