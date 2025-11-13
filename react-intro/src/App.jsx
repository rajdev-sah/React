import React from "react";
import "./App.css";
import Person from "./Person";
import Animal from "./Animal";
import MovieList from "./MovieList";
import CustomTypography from "./CustomTypography";
import CustomButton from "./CustomButton";
import CustomTextField from "./CustomTextField";
import CustomDiv from "./CustomDiv";

const movies = [
  {
    name: "Animal",
    leadActor: "Ranbir",
  },
  {
    name: "Pushpa",
    leadActor: "Allu Arjun",
  },
  {
    name: "Bahubali",
    leadActor: "Prabhas",
  },
];
const App = () => {
  return (
    <div>
      {/*<Person/> */}
      {/* <Animal name="Dog" age={15} />

      <Animal name="Cat" age={1} />

      <Animal name="Cow" age={10} /> */}

      {/* {movies.map((item, index, Array) => {
        return (
          <MovieList key={index} name={item.name} leadActor={item.leadActor} />
        );
      })} */}
      {/* <CustomTypography/> */}
      {/* <CustomButton/> */}
      {/* <CustomTextField/> */}
      <CustomDiv/>
    </div>

  );
};
export default App;
