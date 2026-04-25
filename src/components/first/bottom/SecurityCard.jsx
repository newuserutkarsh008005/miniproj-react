import React, { useState } from "react";

const SecurityCard = ({ icon, title, status, color }) => {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="sec-card">
      
      <div className="left">
        <div 
          className="icon-box"
          style={{ background: `${color}22` }} // light bg
        >
          <span>{icon}</span>
        </div>

        <div>
          <h4>{title}</h4>
          <p>{enabled ? "Enabled" : status}</p>
        </div>
      </div>

      {/* Toggle */}
      <div 
        className={`toggle ${enabled ? "on" : ""}`}
        onClick={() => setEnabled(!enabled)}
      >
        <div className="circle"></div>
      </div>

    </div>
  );
};

export default SecurityCard;