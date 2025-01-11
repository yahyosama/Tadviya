import { FaInstagram, FaTelegram, FaFacebook } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center">

      <div className="w-full max-w-4xl mt-32 bg-white shadow-lg rounded-lg p-6 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-[#453132] mb-6 text-center">Tadviya Haqida</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
        Tadviya – sog‘liq uchun tabiiy va ishonchli mahsulotlar manbai! Biz yuqori sifatli, ekologik toza va samarali vositalarni taqdim etamiz. Tadviya do‘konida har bir mahsulot sog‘lom hayotga qadam tashlashingiz uchun maxsus tanlangan. Tabiatning shifobaxsh kuchidan foydalaning va bugun buyurtma bering!
        </p>
      </div>

      <div className="w-full max-w-4xl mt-10 bg-white shadow-lg rounded-lg p-6 md:p-10">
        <h3 className="text-xl md:text-2xl font-bold text-[#453132] mb-4">Bog'lanish Ma'lumotlari</h3>
        <ul className="space-y-4 text-gray-700">
          <Link to="https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&to=abdulazizhasanov345@gmail.com"><strong>Email:</strong> abdulazizhasanov345@gmail.com</Link>
          <li><strong>Telefon: </strong>+998 20 000 11 79</li>
          <li><strong>Manzil:</strong> Toshkent, O'zbekiston</li>
        </ul>
      </div>

      <div className="w-full max-w-4xl mt-10 bg-white shadow-lg rounded-lg p-6 md:p-10 text-center mb-20">
        <h3 className="text-xl md:text-2xl font-bold text-[#453132] mb-6">Ijtimoiy Tarmoqlar</h3>
        <div className="flex justify-center space-x-8">
          <a
            href="https://www.instagram.com/tadviya.shop/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 text-4xl hover:text-pink-600"
          >
            <FaInstagram />
          </a>
          <a
            href="https://t.me/mr_akee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 text-4xl hover:text-blue-500"
          >
            <FaTelegram />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 text-4xl hover:text-blue-800"
          >
            <FaFacebook />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
