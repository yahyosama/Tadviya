import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useRef, useState } from 'react';
import { Pagination } from 'swiper/modules';
import imgDoc from '../Images/img-4.webp';
import 'swiper/css/pagination';
import 'swiper/css';

const Docs = () => {
  return (
    <div className="w-[100%] h-[100vh] pt-24">
      <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
          <SwiperSlide><div className='w-[100%] h-[100%] bg-white md:pt-12 pt-2 md:px-12 px-4 overflow-y-scroll'>
            <img src={imgDoc} alt="img-doc" className='w-[100%] sm:h-[45vh] h-[35vh] rounded-md object-cover' />
            <div className='mt-6'>
              <h1 className='xs:text-3xl text-xl font-bold'>Maxsulot haqida</h1>
              <p className='mt-3'>Tuyaning orkach yog'i – tabiiy va foydali mahsulot bo'lib, qadimdan tibbiyot va go'zallik sohasida keng qo'llaniladi. U organizmni mustahkamlash, immunitetni oshirish, terini parvarish qilish kabi ko'plab afzalliklarga ega.</p>
            </div>
            <div className='mt-6'>
              <h1 className='xs:text-3xl text-xl font-bold'>Tuyaning O'rkach Yogi Foydalari</h1>
              <ul>
                <li className='mt-2 ml-4 list-decimal'>Immunitetni kuchaytiradi</li>
                <li className='mt-2 ml-4 list-decimal'>Sovuqdan himoya qiladi</li>
                <li className='mt-2 ml-4 list-decimal'>Teri kasalliklariga qarshi yordam beradi</li>
                <li className='mt-2 ml-4 list-decimal'>Qon aylanishini yaxshilaydi</li>
                <li className='mt-2 ml-4 list-decimal'>Sochni mustahkamlaydi va parvarishlaydi</li>
              </ul>
            </div>
            <div className="mt-6">
              <h1 className='xs:text-3xl text-xl font-bold'>Yuyaning o'rkach yog'idan qanday foydalanish kerak?</h1>
              <ul>
                <li className='mt-2 ml-4 list-decimal'>Ichki iste'mol: kuniga 1-2 choy qoshiq bo'sh qoringa yoki ovqatdan keyin ichish.</li>
                <li className='mt-2 ml-4 list-decimal'>Tashqi qo'llash: massaj uchun yoki teriga yupqa qatlam sifatida surish.</li>
                <li className='mt-2 ml-4 list-decimal'>Soch uchun: iliq holatda ildizlarga surtib, 30 daqiqa ushlab yuvish.</li>
              </ul>
            </div>
            <div className="mt-6">
              <h1 className='xs:text-3xl text-xl font-bold'>Tuyaning Orkach Yog'ini Qanday Saqlash Kerak?</h1>
              <p className='mt-2'>Tuyaning orkach yog'ini salqin, quyosh nuridan himoyalangan joyda saqlash tavsiya etiladi.</p>
              <ul>
                <li className='mt-2 ml-4 list-decimal'>Shisha idishda saqlang.</li>
                <li className='mt-2 ml-4 list-decimal'>Qopqog'ini doim yopiq holda tuting.</li>
                <li className='mt-2 ml-4 list-decimal'>Muzlatgichda yoki xona haroratida, ammo issiqlikdan uzoqda joylashtiring.</li>
              </ul>
            </div>
            <div className='mt-6'>
              <h1 className="xs:text-3xl text-xl font-bold">Tuyaning Orkach Yogi: Qachon va Necha Marta Foydalanish Kerak?</h1>
              <p className='mt-2'>Kuniga 1-2 marta ichki iste'mol uchun foydalanish tavsiya etiladi. Tashqi qo'llash esa ehtiyojga qarab amalga oshiriladi. Sovuq mavsumda har kuni foydalanish foydali.</p>
            </div>
          </div></SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Docs