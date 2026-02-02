import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({

//   This DOES mean: // you are receiving values from the parent // you are renaming props.X into local variables
  shows,
  selectedShow,
  setSelectedShow,
}) {

  return (
  <nav className="shows">
      {shows.map((show) => (
        <a
          className={"show" + (show === selectedShow ? " selected" : "")}
          key={show.name}
          onClick={() => setSelectedShow(show)}
        >
          {show.name}
        </a>
      ))}
    </nav>
  );
}