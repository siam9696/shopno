import logo from "../assets/Logo.png";
import flag from "../assets/usa.png";

const Right = () => {
    return (
        <div className="relative flex-1 min-h-full overflow-hidden">
            {/* Content layer */}
            <div className="relative z-10 p-5">
                <p className="text-white text-2xl font-bold mb-10">FAQ</p>
                
                <div className="flex flex-col gap-5 w-full">
                    <p className="text-[#a6a6a6] italic text-sm w-full">Q1: What if my client doesn’t have an SSN?</p>
                    <p className="text-[#18d69b] italic text-sm w-full">
                        They are still eligible, We use alternative data and flexible underwriting
                    </p>

                    <p className="text-[#a6a6a6] italic text-sm w-full">Q2: Will this work with my practice management software?</p>
                    <p className="text-[#18d69b] italic text-sm w-full">
                        StructuredPay is software-light. You simply share our secure portal link with clients or embed it on your website. No integration is needed.
                    </p>

                    <p className="text-[#a6a6a6] italic text-sm w-full">Q3: What happens if the client misses payments?</p>
                    <p className="text-[#18d69b] italic text-sm w-full">
                        We handle communication and collection with the client. You are not responsible for defaults—your payment from StructuredPay is guaranteed.
                    </p>

                    <p className="text-[#a6a6a6] italic text-sm w-full">Q4: How fast do I get paid?</p>
                    <p className="text-[#18d69b] italic text-sm w-full">
                        Within 48 hours once the client’s financing is approved.
                    </p>
                </div>

                <div className="mt-12">
                    <p className="text-white text-m font-medium mb-4">Ready to Offer StructuredPay?</p>
                    <ul className="text-white text-m list-disc ml-5">
                        <li className="my-1">Call (626) 460-9568</li>
                        <li className="my-1">Email rafsun@structuredpay.net</li>
                        <li className="my-1">Visit www.StructuredPay.net</li>
                    </ul>
                </div>
            </div>

            {/* Background image layer */}
            <img
                src={flag}
                alt="flag"
                className="absolute bottom-0 right-0 w-130 pointer-events-none"
            />
        </div>
    );
};

export default Right;
