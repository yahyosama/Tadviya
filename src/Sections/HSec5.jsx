import { db } from "../firebase"; // Firebase konfiguratsiyasini import qiling
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";

const HSec5 = () => {
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false); // Loader uchun

  const clickModal = () => {
    setModal(!modal);
  };

  // Fikrlarni Firebase'ga yuborish
  const submitFeedback = async () => {
    if (name && feedback) {
      setLoading(true); // Loaderni ko'rsatish
      try {
        await addDoc(collection(db, "comments"), {
          name,
          feedback,
          timestamp: new Date(),
        });
        setName("");
        setFeedback("");
        setModal(false);
        fetchComments(); // Fikrlarni qaytadan yuklash
      } catch (error) {
        console.error("Fikrni yuborishda xatolik:", error);
      } finally {
        setLoading(false); // Loaderni yashirish
      }
    }
  };

  // Firebase'dan fikrlarni olish va saralash
  const fetchComments = async () => {
    const q = query(collection(db, "comments"), orderBy("timestamp", "desc")); // Saralash qo‘shildi
    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setComments(data);
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div>
      <div className="w-[100%] xs:h-[70vh] h-[65vh] xl:px-32 px-4 lg:mt-0 sm:mt-72 xs:mt-56 mt-20 bg-red-500">
        <h1 className="text-center xs:text-5xl text-3xl">
          Bizning mijozlar <br /> nima deydi
        </h1>

        <div id="sliders" className="w-[100%] h-[40vh] mt-8 flex py-2">
          <div className="h-[100%] min-w-[300px] py-4 px-4 bg-gray-100">
            <h1 className="text-3xl text-[#402e2d]">Izoh Qoldiring</h1>
            <h3 className="mt-4">
              Eslatma:{" "}
              <span className="text-gray-700 max-w-[200px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </span>
            </h3>
            <button
              className="w-[120px] h-[35px] bg-[#402E2D] text-white mt-4 hover:bg-black"
              onClick={clickModal}
            >
              Izoh qoldirish
            </button>
          </div>

          {/* Fikrlar kartalari */}
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="h-[100%] min-w-[300px] py-4 px-4 bg-gray-100 overflow-hidden"
            >
              <h1 className="text-3xl text-[#402e2d]">{comment.name}</h1>
              <p className="mt-4 text-[#402e2d]">{comment.feedback.slice(0, 200)}</p>
            </div>
          ))}
        </div>

        <div className={`${modal ? "block" : "hidden"}`}>
          <div className="w-[100%] h-[100vh] fixed top-0 left-0 bg-[#0009] z-10 flex items-center justify-center">
            <div className="w-[500px] h-[360px] bg-[#402E2D] px-6 py-2">
              <div className="w-[100%] h-[50px] flex items-center justify-between">
                <h1 id="logo" className="text-3xl text-white">
                  Izoh Qoldiring...
                </h1>
                <FaPlus
                  className="text-[20px] text-white rotate-45 cursor-pointer"
                  onClick={clickModal}
                />
              </div>
              <div className="mt-3">
                <h3 className="text-white">Ismingizni kiriting...</h3>
                <input
                  type="text"
                  placeholder="Ismingizni kiriting..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-[100%] h-[35px] px-2 mt-2 outline-none"
                />
              </div>
              <div className="mt-3">
                <h3 className="text-white">Izoh yozing...</h3>
                <textarea
                  type="text"
                  placeholder="Fikringizni kiriting..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-[100%] h-[95px] px-2 py-2 mt-2 outline-none"
                />
              </div>
              <button
                type="submit"
                onClick={submitFeedback}
                className="w-[100%] h-[35px] bg-white text-[#402e2d] mt-2 hover:opacity-75"
                disabled={loading} // Yuborish vaqtida tugmani o‘chirish
              >
                {loading ? "Yuborilmoqda..." : "Yuborish"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HSec5;
