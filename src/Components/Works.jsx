
const Works = ({ title, main, clr , sl}) => {
    return (
        <div className="flex gap-4 my-5">
            <p className={`${clr} h-10 w-12 text-center font-medium text-xl p-1 rounded-full`}>{sl}</p>
            <div className="w-full">
                <p className="text-white">{title}</p>
                <p className="text-[#a6a6a6] text-sm">{main}</p>
            </div>
        </div>
    )
}
export default Works



