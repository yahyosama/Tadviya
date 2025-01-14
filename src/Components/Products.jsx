import { Link } from 'react-router-dom';
import product1 from '../Images/product-1.png';
import product2 from '../Images/product-1.png';
import product3 from '../Images/product-1.png';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Tuyaning o'rkach yog'i",
      category: "Tabobat",
      gr: '70 g',
      price: "100 000 sum",
      image: product1,
      link: 'https://t.me/mr_akee',
      label: 'Harid qilish'
    },
    {
      id: 2,
      name: "Tuyaning o'rkach yog'i",
      category: "Tabobat",
      price: "60 000 sum",
      gr: '40 g',
      image: product2,
      link: 'https://t.me/mr_akee',
      label: 'Harid qilish'
    },
    {
      id: 3,
      name: "Xurmo changi",
      category: "Tabobat",
      price: "Yangilik...",
      image: product3,
      link: 'https://t.me/mr_akee',
      label: 'Kutilmoqda...'
    },
  ];

  return (
    <div className="w-full h-full pt-20">
      <div className="w-full bg-gray-100 py-10">
        <h1 className="text-center text-5xl font-bold">Barcha Mahsulotlar</h1>
      </div>

      <div className="w-full py-10 px-6 md:px-16 lg:px-24 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-12">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-100 shadow-lg rounded-lg overflow-hidden transform transition"
            >
              <div className="h-56 bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-gray-600 text-sm uppercase">{product.category}</h3>
                <h2 className="text-gray-800 text-xl font-semibold mt-2">
                  {product.name}
                </h2>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-gray-700 font-bold text-lg">
                    {product.price}
                  </span>
                  <Link
                    to={product.link} target='_blank'
                    className="px-4 py-2 bg-[#453132] text-white text-sm font-medium rounded-lg hover:opacity-75"
                  >
                    {product.label}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;