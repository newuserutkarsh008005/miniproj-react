import './styles/bottom.css'
import React from "react";

const Cards = (props) => {
  return (
    <div id='mb'>
    <div id="cardb" >
      <div id="ima" style={{background:props.bg}}>
        <img src={props.img} alt="" />
      </div>
      <div id="cotcar">
        <h2>{props.name}</h2>
        <h4>{props.type}</h4>
      </div>

      <div id="c" style={{color:props.colr}}>
        <h2>{props.per}</h2>
        
      </div>
    </div>
    </div>
  );
};

export default Cards;
