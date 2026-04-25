import React from "react";
import SecurityCard from "./SecurityCard";

const data = [
  {
    icon: "🪪",
    title: "Identity",
    status: "Disable",
    color: "#f7971e"
  },
  {
    icon: "💬",
    title: "Phone",
    status: "Disable",
    color: "#00c9a7"
  }
];

const SecuritySection = () => {
  return (
    <div className="security-section">
      
      {/* Header */}
      <div className="security-header">
        <h3>Security</h3>
        <span className="more">More →</span>
      </div>

      {/* Cards */}
      <div className="security-cards">
        {data.map((e, i) => (
          <SecurityCard key={i} {...e} />
        ))}
      </div>

    </div>
  );
};

export default SecuritySection;