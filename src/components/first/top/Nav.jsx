import React from "react";
import "./styles/Nav/Nav.css";
import { Settings, BellDot, User } from "lucide-react";
const Nav = () => {
  return (
    <div id="Navbar">
      
        <div id="logo">
          <img
            src="data:image/png;base64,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"
            alt=""
          />
          <h3  className="transform hover:scale-110 transition duration-300 delay-75">STREAMEX</h3>
        </div>
        <div id="cont">
          <div className="val">
            <ol>
<li className="text-black cursor-alias hover:text-cyan-400">
  Dashboard
</li>
              <li className="text-black cursor-alias hover:text-cyan-400"> Exchnage</li>
              <li className="text-black cursor-alias hover:text-cyan-400">Set Rank</li>
              <li className="text-black cursor-alias hover:text-cyan-400"> Affiliate</li>
              <li className="text-black cursor-alias hover:text-cyan-400">About</li>
            </ol>
          </div>
        </div>
        <div id="endnav">
          <li>
           
            <Settings color="black"  className="transform hover:scale-110"/>
          </li>
          <li>
            <BellDot color="black"className="transform hover:scale-110" />
          </li>
          <li>
            <User color="black" className="transform hover:scale-110" />
          </li>
       
      </div>

    
    </div>
  );
};

export default Nav;
