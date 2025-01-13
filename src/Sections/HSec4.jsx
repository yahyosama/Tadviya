import { Link } from 'react-router-dom';
import img4 from '../Images/img-4.webp';

const HSec4 = () => {
  return (
    <div className="w-full h-screen flex flex-col lg:flex-row items-center justify-center px-5 lg:px-0 xs:mt-0 mt-[-3rem]">
      {/* Image Section */}
      <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
        <img
          src={img4}
          alt="Xurmo changi"
          className="w-full max-w-[550px] sm:h-[500px] xs:h-[400px] h-[300px] object-cover"
          id="img4"
        />
      </div>

      {/* Content Section */}
      <div className="w-full lg:w-1/2 mt-10 lg:mt-0 text-center lg:text-left lg:pl-10">
        <h1 className="text-4xl xs:text-5xl md:text-6xl font-bold text-[#402E2D]">
          Xurmo changi
        </h1>
        <p className="mt-6 lg:mt-8 text-base md:text-lg lg:max-w-[500px] mx-auto lg:mx-0 text-gray-700">
          Xurmo changi – farzandsizlikka qarshi samarali va tabiiy vosita. U homiladorlik
          imkoniyatini oshirib, erkak va ayollarning reproduktiv salomatligini yaxshilashga yordam
          beradi. 100% tabiiy, xavfsiz va ekologik toza mahsulot.
        </p>
        <div className="mt-8">
          <Link
            to="/products"
            className="py-3 px-10 bg-[#402E2D] text-white text-sm md:text-base rounded-lg shadow-lg hover:bg-black transition duration-300"
          >
            Xarid qilish
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HSec4;
