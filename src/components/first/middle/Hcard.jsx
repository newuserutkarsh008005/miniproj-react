import React from "react";

const Hcard = (props) => {
  return (
    <div id="hcc" style={{ background: props.bg }}>
      
      <div id="himg">
        <img src={props.img} alt="" />
</div>
        <div id="mt">{props.nam}</div>
        <div id="lt">
         {props.pri}
       <div id="detl">
         {props.det}</div>
        </div>
      
    </div>
  );
};

export default Hcard;
