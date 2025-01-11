import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Call = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const q = query(collection(db, "users"), where("phone", "==", phone));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        toast.error("Bu nomer allaqachon mavjud!");
        setLoading(false);
        return;
      }

      await addDoc(collection(db, "users"), {
        name,
        phone,
        createdAt: new Date(),
      });

      toast.success("Muvaffaqiyatli yuborildi!");
      setName("");
      setPhone("+998");
    } catch (e) {
      toast.error("Xatolik yuz berdi. Iltimos, qayta urinib ko‘ring.");
      console.error("Error adding document:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-gray-100 flex flex-col items-center justify-center px-4 py-8 sm:px-8 gap-8 mb-8">
      <h1 className="text-2xl font-bold text-gray-800 text-center">
        Ro'yxatdan o'tish
      </h1>
      <form
        className="flex flex-wrap items-center gap-4 w-full max-w-4xl"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Ismingizni kiriting"
          className="flex-1 min-w-[250px] h-[40px] px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Telefon raqamingizni kiriting"
          className="flex-1 min-w-[250px] h-[40px] px-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <button
          type="submit"
          className={`w-full sm:w-auto h-[40px] px-6 bg-[#402E2D] text-white rounded ${
            loading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#5a4645]"
          }`}
          disabled={loading}
        >
          {loading ? "Yuborilmoqda..." : "Yuborish"}
        </button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Call;
