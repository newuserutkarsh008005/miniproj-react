import React from "react";

const Cards = (props) => {
  return (
    <div id="cardsb" style={{background:props.bg}}>
      <div id="imca">
        <img src={props.img} alt="" />
      </div>
      <div id="contcar">
        <h2>{props.name}</h2>
        <h4>{props.type}</h4>
      </div>

      <div id="sc">
        <h2>{props.per}</h2>
        <h2>{props.gr}</h2>
      </div>
    </div>
  );
};

export default Cards;
