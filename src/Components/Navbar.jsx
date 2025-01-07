import { useState } from 'react'
import { Link } from 'react-router-dom';
import { FaPlus } from "react-icons/fa6";

const Navbar = () => {
  const [toggle, setToggleState] = useState(false);

  const clickToggleState = () => {
    setToggleState(!toggle)
  }

  return (
    <div className="w-[100%] h-[80px] bg-[#F4D9C7] font-mono flex items-center sm:justify-around justify-between sm:px-4 px-8 top-0 left fixed">
        <h1 className={`${toggle ? 'font-bold text-3xl text-white z-10' : 'font-bold text-3xl'} sm:text-black text-white`}>SHIFO ZAMIN</h1>

        <ul className='hidden sm:block'>
            <Link to="/" className="text-gray-700 hover:text-black py-2 px-4">Bosh Sahifa</Link>
            <Link to="/" className="text-gray-700 hover:text-black py-2 px-4">Maxsulotlar</Link>
            <Link to="/" className="text-gray-700 hover:text-black py-2 px-4">Aloqa</Link>
        </ul>

        <div className={`${toggle ? 'block' : 'hidden'} sm:hidden block`}>
            <div className='w-[100%] h-[280px] bg-[#0008] fixed top-0 left-0'>
                <ul className='px-8 mt-24'>
                    <Link to="/" className="block mt-4 text-white">Bosh Sahifa</Link>
                    <Link to="/" className="block mt-4 text-white">Maxsulotlar</Link>
                    <hr className='text-gray-400 mt-6 mb-7' />
                    <Link to="/" className='px-[46.1%] py-3 bg-black rounded-md text-white'>Aloqa</Link>
                </ul>
            </div>
        </div>

        {toggle ? <FaPlus className="cursor-pointer block sm:hidden text-2xl rotate-45 text-white z-100" onClick={clickToggleState} /> : <FaPlus className="cursor-pointer block sm:hidden text-2xl" onClick={clickToggleState} />}
    </div>
  )
}

export default Navbar;