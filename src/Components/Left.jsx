import Works from "./Works"
const Left = () => {
    return (
        <div className="flex-1 min-h-full px-10">
            <div className="w-full">
                <hr className="border-t border-gray-300 mb-4" />
                <p className="text-white italic text-m text-center">Empower More Clients to Say <span className="text-[#18d69b]">"Yes"</span> with Easy, Flexible Payment Options.</p>
                <hr className="border-t border-gray-300 my-4" />
                <p className="text-white text-2xl font-bold mb-4 mt-8">ABOUT US</p>
                <p className="text-[#a6a6a6] text-m mb-4">We are a BNPL (Buy Now, Pay Later) solution designed to help immigration lawyers get paid upfront while giving clients the freedom to pay over time.</p>
                <p className="text-white text-2xl font-bold mb-4">HOW IT WORKS?</p>
                <Works title="Down Payment" clr="bg-[#18d69b]" sl="1" main="The client covers 30–50% of your fee upfront (Client chooses the percentage)." />
                <Works title="Easy Online Application" clr="bg-[#ff66c4]" sl="2" main="The client applies for financing through our secure portal- no need for SSN. Approval is often instant or within 24 hours." />
                <Works title="Immediate Funding to You" clr="bg-[#5e17eb]" sl="3" main={
                    <p><span className="text-white ">Structured<span className="text-[#18d69b]">Pay</span></span> promptly pays the remaining balance of your legal fee, minus 8-12% service charge , that is depend on the payback term</p>

                } />
                <Works title="Client Repays Over Time" clr="bg-[#ff3131]" sl="4" main={
                    <p>Client makes  payments to <span className="text-white ">Structured<span className="text-[#18d69b]">Pay</span></span> We handle all billing and collection. We typically charge a 10-18% fee to client depended on term / case size</p>

                } />

            </div>
        </div>
    )
}

export default Left
