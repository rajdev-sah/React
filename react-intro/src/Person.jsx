import React from "react";

const personDetail = {
  imageSrc:
    "https://media.breitbart.com/media/2015/03/ap_vladimir-putin_ap-photo4.jpg",
  politicianName: "Vladimir Putin",
};
const Person = () => {
  return (
    <div
      style={{
        border: "1px solid black",
      }}
    >
      <img
        style={{
          height: "400px",
          width: "400px",
          objectFit: "cover",
        }}
        src={personDetail.imageSrc}
      />

      <h3>{personDetail.politicianName}</h3>
    </div>
  );
};

export default Person;
