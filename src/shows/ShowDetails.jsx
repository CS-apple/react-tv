import { useState } from "react";

import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

import "./shows.css";

/** Allows users to browse through the episodes of the given show */
// export default function ShowDetails({show}) {
export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  // const selectedShow = tvShows[0]
  // console.log(selectedShow)

  if(show === undefined)return;
  if(!show) {return<p>select a show</p>}
// console.log(show)
  return (<div className="show-details">
    <EpisodeList 
      name={show.name} 
      episodes = {show.episodes} 
      selectedEpisode={selectedEpisode}
      setSelectedEpisode={setSelectedEpisode}
    />

    <EpisodeDetails episode={selectedEpisode} />
  </div>);
}
