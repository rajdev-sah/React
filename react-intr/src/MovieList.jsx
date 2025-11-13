import React from 'react'

const MovieList = (props) => {
    console.log(props)
  return (
  <div>
     <h1>Movie name:{props.name}</h1>
     <p>Actor:{props.leadActor}</p>
     </div>
     )
  
};

export default MovieList;
