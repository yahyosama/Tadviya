import { Link } from 'react-router-dom'
import img4 from '../Images/img-4.webp'

const HSec4 = () => {
  return (
    <div className="w-[100%] h-[100vh]">
        <div className="w-[100%] h-[100%] lg:flex block items-center justify-evenly lg:px-0 sm:px-24 xs:px-12 px-5 lg:pt-0 pt-12 sm:mt-0 xs:mt-36 mt-14">
            <img src={img4} alt="img-4" className='lg:w-[550px] w-[100%] sm:h-[500px] xs:h-[400px] h-[300px]' id='img4' />
            <div className='lg:mt-0 mt-20'>
                <h1 className='xs:text-6xl text-4xl text-[#402E2D]'>we provide you <br /> the best you</h1>
                <p className='lg:max-w-[500px] max-w-[900px] lg:mt-12 mt-6 mb-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat tempora nihil velit. Harum, molestiae ab! Aspernatur ducimus veritatis, labore natus delectus culpa repudiandae unde eveniet fuga voluptatum suscipit. Placeat adipisci dignissimos libero sequi architecto eos.</p>
                <Link to="/" className="py-3 px-12 bg-[#402E2D] text-white hover:bg-black">Buy Now</Link>
                <div className='mb-12 w-[100px] h-[100px] lg:hidden block'></div>
            </div>
        </div>
    </div>
  )
}

export default HSec4