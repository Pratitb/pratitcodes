import { desc } from "../utils/data"

const Header = () => {
    return (
        <div className="flex flex-col items-center">
            <p className='text-2xl uppercase font-bold'>pratit codes</p>
            <p className="text-sm text-center max-w-[540px]">{desc}</p>

        </div>
    )
}

export default Header