import { Link } from "react-router-dom";
import img2 from '../Images/img-3.webp';
import img3 from '../Images/img-4.webp';

const HSec2 = () => {
  return (
    <div className="w-[100%] xl:h-[120vh] sm:h-[210vh] xs:h-[190vh] h-[145vh]">
        <div className="w-[100%] h-[100%] xl:flex block items-center justify-between lg:px-32 px-4 pt-12">
            <div>
                <h1 className="xs:text-6xl text-4xl text-[#402E2D] font-medium font-mono">Maxsulot haqida</h1>
                <p className="max-w-[400px] mt-5 mb-10">Tuyaning o‘rkachi yog‘i – salomatlik uchun tabiatning bebaho sovg‘asi! </p>
                <Link to="/maxsulotlar" className="py-3 px-16 bg-[#402E2D] text-white hover:bg-black">Hariq qilish</Link>
                <div className="xl:mt-20 mt-16">
                    <img src={img2} alt="img-3" className="xl:w-[580px] w-[100%] sm:h-[450px] xs:h-[350px] h-[210px] xl:mt-0 mt-8" />
                </div>
            </div>

            <div>
                <div>
                    <img src={img3} alt="img-4" className="xl:w-[580px] w-[100%] sm:h-[470px] xs:h-[350px] h-[220px] xl:mt-0 mt-8" />
                </div>
                <p className="xl:max-w-[590px] max-w-[1100px] mt-10 mb-10">Bu shifobaxsh yog‘ nafas yo‘llarini tozalashda, bo‘g‘im og‘riqlarini yengillatishda va immunitetni mustahkamlashda ajoyib yordam beradi. 100% tabiiy va ekologik toza bo‘lgan mahsulotimiz sog‘liqni tiklash va saqlashda ishonchli tanlovdir. Bugun buyurtma bering va sog‘lom hayot sari qadam tashlang!</p>
                <Link to="/batafsil" className="py-3 px-8 border-2 border-[#402E2D] hover:bg-[#402E2D] hover:text-white">Read More</Link>
            </div>
        </div>
    </div>
  )
}

export default HSec2