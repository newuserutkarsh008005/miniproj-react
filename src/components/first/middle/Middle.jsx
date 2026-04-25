import React from "react";
import Hcard from "./Hcard";
import Vcard from "./Vcard";
import "./style/middle.css";
import { SquareArrowOutUpRight } from "lucide-react";
import Cards from "../top/Cards";
const coins = [
  {
    img: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    bg: "linear-gradient(135deg, #f7971e, #ffd200)",
    name: "Bitcoin",
    price: "$67,450",
    detail: "Decentralized digital currency store value",
  },
  {
    img: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    bg: "linear-gradient(135deg, #3a7bd5, #00d2ff)",
    name: "Ethereum",
    price: "$3,250",
    detail: "Smart contracts powering decentralized applications",
  },
  {
    img: "https://cryptologos.cc/logos/litecoin-ltc-logo.png",
    bg: "linear-gradient(135deg, #757f9a, #d7dde8)",
    name: "Litecoin",
    price: "$95",
    detail: "Fast peer to peer crypto payments",
  },
  {
    img: "https://cryptologos.cc/logos/xrp-xrp-logo.png",
    bg: "linear-gradient(135deg, #444, #414345)",
    name: "Ripple (XRP)",
    price: "$0.62",
    detail: "Bank focused instant global payments network",
  },
];
const coinsA = [
  {
    img: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    change: "+45.2%",
    bg: "linear-gradient(135deg, #f7971e, #ffd200)",
    action: "Take"
  },
  {
    img: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    change: "+83.8%",
    bg: "linear-gradient(135deg, #3a7bd5, #00d2ff)",
    action: "Take"
  },]
const Middle = () => {
  return (
    <div id="mdl">
      <div id="hc">
        <div id="mnav">
          <span>Wallet</span>
          <span id="sm">More </span>
          <SquareArrowOutUpRight color="grey" />
        </div>
        <div id="hcl">
          {coins.map((e) => (
            <Hcard
              img={e.img}
              bg={e.bg}
              nam={e.name}
              pri={e.price}
              det={e.detail}
            />
          ))}
        </div>
      </div>
      <div id="vc">
        <div id="vcn">
          <span>Trading Fee</span>
          <span>More</span>
        </div>
        
        {coinsA.map((e) => (
          <Vcard 
          img={e.img}
          bg={e.bg}
          per={e.change}
          ac={e.action}
          />
        ))}
      </div>
    </div>
  );
};

export default Middle;
