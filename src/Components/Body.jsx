import flag from "../assets/usa.png"
import Left from "./Left";
import Middle from "./Middle";
import Right from "./Right";

const Body =  ()=>{
  return (
    <div className=" flex flex-row min-size-full min-w-full mt-8 mb-10">
        <div className="flex flex-row min-size-full min-w-full pr-5 mt-8 mb-10">
        <Left />
        <Middle />
        <Right />
        </div>
        
    </div>
  )
}

export default Body
