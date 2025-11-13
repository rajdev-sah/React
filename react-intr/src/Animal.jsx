import React from 'react'

const Animal = (props) => {
    console.log(props)
  return (
    <div>
      <h1>{props.name}</h1>
      <p>Average age:{props.age}</p>
    </div>
  );
};

export default Animal;
