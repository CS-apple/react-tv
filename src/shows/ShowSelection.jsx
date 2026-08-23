import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({shows, selectedShow,setSelectedShow}) {
  const showList = shows.map((show) => <a 
  className={"show"+ (selectedShow === show ? " selected" : "" )}
   key={show.name}
   onClick={()=>setSelectedShow(show)}
   >
    {show.name}
    </a>)
  return (<nav className="shows">{showList}</nav>);
}
