import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import { FaPlus } from "react-icons/fa6";

const Navbar = () => {
  const [toggle, setToggleState] = useState(false);

  const clickToggleState = () => {
    setToggleState(!toggle)
  }

  return (
    <div className="w-[100%] h-[80px] bg-[#F4D9C7] font-mono flex items-center sm:justify-around justify-between sm:px-4 px-8 top-0 left fixed shadow-sm shadow-[#0001] z-10">
        <h1 id='logo' className={`${toggle ? 'font-bold  text-white z-10' : 'font-bold text-3xl'} sx:text-4xl text-xl`}>Tadviya <span id='shop' className={`${toggle ? 'text-[12px] py-[5px] px-[5px] bg-[#fff] rounded-md mt-[25px] text-black' : 'text-[12px] py-[5px] px-[5px] bg-[#0001] rounded-md mt-[25px]'}`}>shop</span></h1>

        <ul className='hidden sm:block'>
            <Link to="/" className="text-gray-700 hover:text-black py-2 px-4">Bosh Sahifa</Link>
            <Link to="/products" className="text-gray-700 hover:text-black py-2 px-4">Maxsulotlar</Link>
            <Link to="/about" className="text-gray-700 hover:text-black py-2 px-4">Aloqa</Link>
        </ul>

        <div className={`${toggle ? 'block' : 'hidden'} sm:hidden block`}>
            <div className='w-[100%] h-[280px] bg-[#402E2D] fixed top-0 left-0'>
                <ul className='px-8 mt-24'>
                    <NavLink to="/" className="block mt-4 text-white" onClick={clickToggleState}>Bosh Sahifa</NavLink>
                    <NavLink to="/products" className="block mt-4 text-white" onClick={clickToggleState}>Maxsulotlar</NavLink>
                    <hr className='text-gray-400 mt-6 mb-7' />
                    <Link to="/about" className='px-[46.1%] py-3 bg-white rounded-md text-black' onClick={clickToggleState}>Aloqa</Link>
                </ul>
            </div>
        </div>

        {toggle ? <FaPlus className="cursor-pointer block sm:hidden text-2xl rotate-45 text-white z-100" onClick={clickToggleState} /> : <FaPlus className="cursor-pointer block sm:hidden text-2xl" onClick={clickToggleState} />}
    </div>
  )
}

export default Navbar;