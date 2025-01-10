import { FaInstagram, FaTelegram, FaFacebook } from 'react-icons/fa';

const Call = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center">

      <div className="w-full max-w-4xl mt-32 bg-white shadow-lg rounded-lg p-6 md:p-10">
        <h2 className="text-2xl md:text-3xl font-bold text-[#453132] mb-6 text-center">Tadviya Haqida</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Tadviya – bu yuqori sifatli va ishonchli xizmatlarni taqdim etishga qaratilgan kompaniya. Biz
          mijozlarimizning ishonchini qozonish uchun har doim samimiy va professional yondashuvni maqsad qilganmiz.
        </p>
      </div>

      <div className="w-full max-w-4xl mt-10 bg-white shadow-lg rounded-lg p-6 md:p-10">
        <h3 className="text-xl md:text-2xl font-bold text-[#453132] mb-4">Bog'lanish Ma'lumotlari</h3>
        <ul className="space-y-4 text-gray-700">
          <li><strong>Email:</strong> info@tadviya.com</li>
          <li><strong>Telefon:</strong> +998 90 123 45 67</li>
          <li><strong>Manzil:</strong> Toshkent, O'zbekiston</li>
        </ul>
      </div>

      <div className="w-full max-w-4xl mt-10 bg-white shadow-lg rounded-lg p-6 md:p-10 text-center mb-20">
        <h3 className="text-xl md:text-2xl font-bold text-[#453132] mb-6">Ijtimoiy Tarmoqlar</h3>
        <div className="flex justify-center space-x-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 text-4xl hover:text-pink-600"
          >
            <FaInstagram />
          </a>
          <a
            href="https://t.me"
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

export default Call;
