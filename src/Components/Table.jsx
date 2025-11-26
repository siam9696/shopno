import Works from "./Works"
const Table = () => {
    return (
            <div className="w-full">
                <div className="flex">
                    <p className="text-[#a6a6a6] flex-6 text-center">Case Value</p>
                    <p className="text-[#a6a6a6] flex-5 text-center">10,000</p>
                </div>
                <hr className="border-t border-gray-300 my-3" />
                <div className="flex">
                    <p className="text-[#a6a6a6] flex-6 text-center">Customer Downpayment</p>
                    <p className="text-[#a6a6a6] flex-5 text-center">3,000</p>
                </div>
                <hr className="border-1 border-gray-300 my-3" />
                <div className="flex">
                    <p className="text-[#ff3131] flex-6 text-center">Lawyer Fee Due</p>
                    <p className="text-[#ff3131] flex-5 text-center">7,000</p>
                </div>
                <hr className="border-1 border-gray-300 my-3" />
                <div className="flex">
                    <p className="text-[#a6a6a6] flex-6 text-center">SP Origination Fee (10%) </p>
                    <p className="text-[#a6a6a6] flex-5 text-center">700</p>
                </div>
                <hr className="border-1 border-gray-300 my-3" />
                 <div className="flex">
                    <p className="text-[#18d69b] flex-6 text-center">SP Pays Lawyer</p>
                    <p className="text-[#18d69b] flex-5 text-center">6,400</p>
                </div>
                <hr className="border-1 border-gray-300 my-3" />
                <div className="flex">
                    <p className="text-[#a6a6a6] flex-6 text-center">2 year term , 9% annual Fee to Customer </p>
                    <p className="text-[#a6a6a6] flex-5 text-center">1,400</p>
                </div>
                <hr className="border-1 border-gray-300 my-3" />
                <div className="flex">
                    <p className="text-[#cb6ce6] flex-6 text-center">Customer Monthly Repayment to SP  </p>
                    <p className="text-[#cb6ce6] flex-5 text-center">$344</p>
                </div>
            </div>
    )
}

export default Table
