import { useState } from "react";


import ShowDetails from "./shows/ShowDetails";
import ShowSelection from "./shows/ShowSelection";

import './index.css'
import { tvShows } from "./shows/data";

export default function App({}) {
  const[shows] = useState(tvShows);
  const[selectedShow,setSelectedShow]= useState(null);

  console.log(tvShows);
  // console.log(sele)
  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection 
        shows={shows}
        selectedShow= {selectedShow} 
        setSelectedShow={setSelectedShow}/>
      </header>
      <main>
        {!selectedShow ? "select a show" : <ShowDetails show={selectedShow}/>}
      </main>
    </>
  );
}
