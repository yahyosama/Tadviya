import { Link } from 'react-router-dom';
import img1 from '../Images/img-1.png';
import HSec1 from '../Sections/HSec1';
import HSec2 from '../Sections/HSec2';
import HSec3 from '../Sections/HSec3';
import HSec4 from '../Sections/HSec4';
import HSec5 from '../Sections/HSec5';

const Home = () => {
  return (
    <div>
      <div className="w-[100%] lg:h-[110vh] sm:h-[170vh] h-[155vh] bg-[#F4D9C7] pt-36">
        <h1 className="xs:text-7xl sx:text-6xl text-5xl font-bold text-center text-[#402E2D]">Protecting Beauty</h1>
        <div className="w-[100%] h-[60vh] mt-6 lg:flex block items-center justify-around xl:px-32 lg:px-4 md:px-52 sm:px-20 px-8">
          <div>
            <h1 className='lg:mt-0 mt-20 text-3xl mb-3 font-bold'>Our News</h1>
            <p className="max-w-[480px] text-[15px]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi eius inventore odio, aliquam ullam nostrum. Illo fugit </p>
            <p className="max-w-[480px] text-[15px] mt-5 mb-12">Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi eius inventore odio, aliquam ullam nostrum. Illo fugit </p>
            <Link to="/" className="py-3 px-6 bg-[#453132] text-white hover:bg-black">MAXSULOTNI KO'RISH</Link>
          </div>
          <div className='h-[500px] sm:mt-0 mt-[-3rem]'>
            <img src={img1} alt="" className='sm:w-[350px] w-[300px]' />
          </div>
          <div className='lg:w-[25%] w-[100%] h-[90px] items-center justify-center sx:mt-0 mt-[-2rem]'>
            <h1 className='mb-2 text-2xl text-[#402E2D]'>The best for</h1>
            <p className='text-[15px]'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eum, dignissimos.</p>
          </div>
        </div>
      </div>

      <HSec1 />
      <HSec2 />
      <HSec3 />
      <HSec4 />
      <HSec5 />
    </div>
  )
}

export default Home