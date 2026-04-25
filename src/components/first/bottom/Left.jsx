import React from 'react'
import Cards from './Cards.jsx'

const port = [
  {
    img: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    bg: "linear-gradient(135deg, #f7971e, #ffd200)",
    name: "Bitcoin",
    purchasedOn: "12 Jan 2026",
    gainLoss: "+420.75",
    color: "green",
    isOpen: false   // folding prop
  },
  {
    img: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=2",
    bg: "linear-gradient(135deg, #232526, #414345)",
    name: "Bitcoin",
    purchasedOn: "03 Feb 2026",
    gainLoss: -180.20,
    color: "red",
    isOpen: false   // folding prop
  }
];
const Left = () => {
  return (
    <div id='bl'>
        <div id="bnav">
            <span>Transaction</span>
            <span id='more'>More</span>
        </div>
        <div id="bc">
           {port.map((e, i) => (
  <Cards 
    key={i}
    img={e.img}
    name={e.name}
    type={e.purchasedOn}
    per={e.gainLoss}
    bg={e.bg}
    colr={e.color}
  />
))}

        </div>
    </div>
  )
}

export default Left
