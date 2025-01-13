import React from 'react';

const HSec1 = () => {
  return (
    <div className="w-full bg-[#FFF6F1] py-8">
      <div className="container mx-auto px-4 lg:px-16">
        {/* Title */}
        <h1 className="text-center text-[#402E2D] text-2xl sm:text-3xl lg:text-4xl font-bold mb-8">
          Maxsulotlarimiz shu yerda
        </h1>

        {/* List of Platforms */}
        <ul className="flex flex-wrap items-center justify-center gap-8">
          <li className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#402E2D]">
            Telegram
          </li>
          <li className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#402E2D]">
            Instagram
          </li>
          <li className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#402E2D]">
            Uzum
          </li>
          <li className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#402E2D]">
            Facebook
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HSec1;
