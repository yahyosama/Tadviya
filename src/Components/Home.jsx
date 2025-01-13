import { Link } from 'react-router-dom';
import img1 from '../Images/img-1.png';
import HSec1 from '../Sections/HSec1';
import HSec2 from '../Sections/HSec2';
import HSec3 from '../Sections/HSec3';
import HSec4 from '../Sections/HSec4';
import HSec5 from '../Sections/HSec5';
import Call from './Call';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="w-full bg-[#F4D9C7] pt-36 pb-10">
        <div className="container mx-auto px-4 lg:px-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center text-[#402E2D]">
            Tabiyat mo'jizasi
          </h1>
          <div className="flex flex-wrap items-center justify-between mt-10 gap-8">
            {/* Text Section */}
            <div className="lg:w-1/2 w-full">
              <h2 className="text-2xl lg:text-3xl font-bold mb-4">
                Tabiiy sifat va sifobaxsh ta'sir
              </h2>
              <p className="text-base lg:text-lg text-gray-700 mb-4">
                Tuyaning o'rkachi yog'i nafas yo'llari, bo'g'im og'rig'i va immunitetni mustahkamlashda samarali yordam beradi.
              </p>
              <p className="text-base lg:text-lg text-gray-700 mb-6">
                Yuqori sifatli, ekologik toza yog' bizning do'konda maxsus narxlarda mavjud. Qulay yetkazib beramiz!
              </p>
              <Link
                to="/products"
                className="inline-block py-3 px-6 bg-[#453132] text-white font-semibold rounded-lg hover:bg-black transition-all"
              >
                MAXSULOTNI KO'RISH
              </Link>
            </div>

            {/* Image Section */}
            <div className="lg:w-1/3 w-full flex justify-center">
              <img
                src={img1}
                alt="Product"
                className="w-[280px] sm:w-[350px] object-contain"
              />
            </div>

            {/* Extra Information */}
            <div className="lg:w-1/4 w-full text-center lg:text-left">
              <h2 className="text-xl lg:text-2xl font-bold text-[#402E2D] mb-2">
                Oilangiz sog'ligi uchun mukammal tanlov
              </h2>
              <p className="text-base text-gray-700">
                100% tabiiy mahsulot. Salomatlikni tiklash va asrab qolish uchun
                ishonchli va xavfsiz yechim.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <HSec1 />
      <HSec2 />
      <HSec3 />
      <HSec4 />
      <HSec5 />
      <Call />
    </div>
  );
};

export default Home;
