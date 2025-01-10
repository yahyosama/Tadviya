import { Link } from 'react-router-dom';
import product1 from '../Images/product-1.png'

const Products = () => {
  return (
    <div className="w-[100%] h-[100vh] pt-20">
      <div className="w-[100%] h-[20vh] bg-gray-100">
        <div className="w-[100%] h-[100%] flex items-center justify-center">
          <div>
            <h1 className="text-5xl font-bold">Barcha Maxsulotlar</h1>
          </div>
        </div>
      </div>
      <div className='w-[100%] h-[70vh] bg-red-500 py-4 px-32'>
        <div className='w-[100%] h-[100%]'>
          <div className='w-[300px] h-[380px] bg-[#f1f2f3]'>
            <div className='w-[100%] h-[70%] bg-orange-500'>
              <img src={product1} alt="product-1" className='w-[100%] h-[100%]' />
            </div>
            <div className='py-2 px-2'>
              <div className='w-[100%] h-[20px] flex items-center justify-between pr-2'>
                <h3 className='text-gray-700'>Tabobat</h3>
                <h3>$11</h3>
              </div>
              <h1 className='font-bold mt-2'>Tuyaning o'rkach yog'i</h1>
              <div>
                <Link to="/"></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products