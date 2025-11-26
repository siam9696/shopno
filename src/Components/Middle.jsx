import Table from "./Table"
const Middle = () => {
    return (
        <div className="flex-1 min-h-full px-10 ">
            <div className="w-full min-h-full">
                <p className="text-white text-2xl font-bold mb-15">SAMPLE FUNDING</p>
                <Table />
                <p className="text-white text-sm mt-15">
                    With StructuredPay, the lawyer immediately receives <span className="text-[#18d69b]">$6,400,</span> while the client enjoys a manageable monthly payment of <span className="text-[#18d69b]">$344</span>—making legal representation more accessible and ensuring your firm gets paid without delay or default risk.
                </p>
                <ul className="text-white italic text-sm list-disc mt-10 mb-15">
                    <li className="">Figures Shown are Illustrative: Actual fees, terms, and monthly payments may vary based on credit approval, jurisdiction, and case specifics.</li>
                    <li>Multiple Repayment Options: We offer 6-, 12-, or 24-month plans; rates and fees adjust accordingly to match your clients’ needs.</li>
                    <li>Compliance: StructuredPay aligns with ABA rules on third-party fee financing; we prioritize transparency to protect you and your clients</li>
                </ul>
            </div>
        </div>
    )
}

export default Middle
