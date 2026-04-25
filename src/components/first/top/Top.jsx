
import Nav from "./Nav"
import Left from "./Left"
import Between from "./Between"
import Right from "./Right"
const top = () => {
  return (
    <div >
        
        <Nav />
        <div className="flex  ">

       
        <Left  />
        <Between /> 
        <Right />
        </div>
    </div>
  )
}

export default top