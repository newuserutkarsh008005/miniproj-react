import React from 'react'
import './styles/Left/right.css'
import Cards from './Cards'
const bD = [
  {
    img: "https://images.unsplash.com/photo-1623227413711-25ee4388dae3?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Yml0Y29pbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Bitcoin",
    type: "Store of Value",
    percentRise: "5.2%",
    growthRate: "Moderate"
  },
  {
    img: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    name: "Ethereum",
    type: "Smart Contract Platform",
    percentRise: "7.8%",
    growthRate: "High"
  },
  {
    img: "https://cryptologos.cc/logos/litecoin-ltc-logo.png",
    name: "Litecoin",
    type: "Peer-to-Peer Currency",
    percentRise: "3.4%",
    growthRate: "Stable"
  },
  {
    img: "https://images.unsplash.com/photo-1651055699023-36d26d793a21?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cmlwcGxlJTIweHByJTIwYml0Y29pbnxlbnwwfHwwfHx8MA%3D%3D",
    name: "Ripple (XRP)",
    type: "Payment Protocol",
    percentRise: "6.1%",
    growthRate: "Fast"
  }
];
const Right = () => {
  return (
    <div id="nen">
      <div id="content">
        {bD.map((e, i) => (
          <Cards 
            key={i}
            img={e.img} 
            name={e.name} 
            type={e.type} 
            per={e.percentRise} 
            gr={e.growthRate}
          />
        ))}
      </div>
    </div>
  );
};


export default Right