import logo from "../assets/Logo.png";
import banner from "../assets/banner.png"
const Head =  ()=>{
  return (
    <div className="flex  flex-row h-20  gap-1 items-center px-1">  
      <div className="w-10 full flex item-center overflow-hidden"><img src={logo} className="w-38 h-25 object-cover"/></div>
      <div className="flex items-center  h-full"><span className="text-white text-3xl font-light">Structured</span>
      <span className="text-[#18d69b] text-3xl font-light">Pay</span></div>
      <div className="w-[60%] full flex item-center overflow-hidden"><img src={banner} className="w-full h-10 object-cover"/></div>
    </div>
  )
}

export default Head
