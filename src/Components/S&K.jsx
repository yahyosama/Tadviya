import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import copy from "clipboard-copy";

// Vaqtni formatlash funksiyasi
const formatDate = (timestamp) => {
  if (!timestamp) return "Noma'lum vaqt";
  const date = timestamp.toDate(); // Firestore Timestamp obyektini JavaScript Date obyektiga aylantirish
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
};

const SK = () => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isUserView, setIsUserView] = useState(true);

  // Foydalanuvchilar va izohlarni olish
  const fetchData = async () => {
    setLoading(true);
    try {
      const usersSnapshot = await getDocs(collection(db, "users"));
      const users = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        registeredAt: doc.data().registeredAt, // Vaqtni olish
      }));
      setRegisteredUsers(users);

      const commentsSnapshot = await getDocs(collection(db, "comments"));
      const feedbacks = commentsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt, // Vaqtni olish
      }));
      setComments(feedbacks);
    } catch (error) {
      toast.error("Ma'lumotlarni olishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  // Foydalanuvchini o'chirish
  const deleteUser = async (id) => {
    try {
      await deleteDoc(doc(db, "users", id));
      fetchData();
      toast.success("Foydalanuvchi muvaffaqiyatli o'chirildi.");
    } catch (error) {
      toast.error("Foydalanuvchini o'chirishda xatolik yuz berdi.");
    }
  };

  // Izohni o'chirish
  const deleteComment = async (id) => {
    try {
      await deleteDoc(doc(db, "comments", id));
      fetchData();
      toast.success("Izoh muvaffaqiyatli o'chirildi.");
    } catch (error) {
      toast.error("Izohni o'chirishda xatolik yuz berdi.");
    }
  };

  // Foydalanuvchi yoki izohni o'chirish tasdiq modali
  const handleDeleteClick = (id, type) => {
    setDeleteTargetId({ id, type });
    setIsModalOpen(true);
  };

  // Telefon raqamini nusxalash
  const handleCopyPhone = (phone) => {
    copy(phone);
    toast.success("Telefon raqami nusxalandi!");
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-semibold text-center mb-8">Admin Panel</h1>

      <div className="flex justify-center space-x-6 mb-8 pt-4">
        <button
          onClick={() => setIsUserView(true)}
          className={`text-lg font-medium ${isUserView ? "text-blue-500" : "text-gray-500"}`}
        >
          Bog'langanlar
        </button>
        <button
          onClick={() => setIsUserView(false)}
          className={`text-lg font-medium ${!isUserView ? "text-blue-500" : "text-gray-500"}`}
        >
          Fikrlar
        </button>
      </div>

      <div className="space-y-8">
        {isUserView ? (
          <div>
            <h2 className="text-2xl font-semibold">Ro'yxatdan o'tgan foydalanuvchilar</h2>
            {loading ? (
              <p className="text-center">Yuklanmoqda...</p>
            ) : (
              <div className="space-y-4 mt-4">
                {registeredUsers.map((user) => (
                  <div key={user.id} className="p-4 bg-white shadow-lg rounded-md flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <p className="text-gray-700">{user.phone}</p>
                      <p className="text-gray-500 text-sm">
                        Ro'yxatdan o'tgan: {formatDate(user.registeredAt)}
                      </p>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={() => handleCopyPhone(user.phone)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        Nusxalash
                      </button>
                      <button
                        onClick={() => handleDeleteClick(user.id, "user")}
                        className="text-red-500 hover:text-red-700"
                      >
                        O'chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-semibold">Fikrlar</h2>
            {loading ? (
              <p className="text-center">Yuklanmoqda...</p>
            ) : (
              <div className="space-y-4 mt-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 bg-white shadow-lg rounded-md">
                    <h3 className="text-xl font-semibold">{comment.name}</h3>
                    <p className="text-gray-700">{comment.feedback}</p>
                    <p className="text-gray-500 text-sm">
                      Yozilgan: {formatDate(comment.createdAt)}
                    </p>
                    <div className="flex space-x-4 mt-2">
                      <button
                        onClick={() => handleDeleteClick(comment.id, "comment")}
                        className="text-red-500 hover:text-red-700"
                      >
                        O'chirish
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default SK;
