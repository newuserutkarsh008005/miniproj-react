import Button from "./Button";
import "./styles/Left/left.css";
import { MoveDown, MoveUp } from "lucide-react";

const Left = () => {
  return (
    <div id="newn">
      <div id="tl">
        <h3>Balance Details</h3>
      </div>
      <div id="tlb">
        <h1>$ 2,189,291,122</h1>
        <h3>3.1300109 UTC</h3>
      </div>
      <div id="btl">
        <MoveDown className="text-emerald--500 w10 h-10 bg-emerald-300 rounded-b-full pb-1.5 " />

        <div id="btb">
          <h1>$13,110,100</h1>
          <h3>income</h3>
        </div>
        <MoveUp className="text-violet-500 w10 h-10 bg-violet-300 rounded-b-full pb-1.5 " />
        <div id="btb">
          <h1>$13,110,100</h1>
          <h3>income</h3>
        </div>
      </div>
      <div id="ll">
        <Button text={"Recieve"} color="bg-blue-500" />
        <Button text={"Send"} color="bg-cyan-400" />
      </div>
      <div>
        
      </div>
    </div>
  );
};
export default Left;
