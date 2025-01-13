import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import copy from "clipboard-copy";


const formatDate = (timestamp) => {
  if (!timestamp) return "Noma'lum vaqt";
  const date = timestamp.toDate(); 
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
};

const SK = () => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isUserView, setIsUserView] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const usersSnapshot = await getDocs(collection(db, "users"));
      const users = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        registeredAt: doc.data().registeredAt,
      }));
      setRegisteredUsers(users);

      const commentsSnapshot = await getDocs(collection(db, "comments"));
      const feedbacks = commentsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt,
      }));
      setComments(feedbacks);
    } catch (error) {
      toast.error("Ma'lumotlarni olishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      await deleteDoc(doc(db, "users", id));
      fetchData();
      toast.success("Foydalanuvchi muvaffaqiyatli o'chirildi.");
    } catch (error) {
      toast.error("Foydalanuvchini o'chirishda xatolik yuz berdi.");
    }
  };

  const deleteComment = async (id) => {
    try {
      await deleteDoc(doc(db, "comments", id));
      fetchData();
      toast.success("Izoh muvaffaqiyatli o'chirildi.");
    } catch (error) {
      toast.error("Izohni o'chirishda xatolik yuz berdi.");
    }
  };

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

      <div className="space-y-8 pb-12">
        {isUserView ? (
          <div>
            <h2 className="text-2xl font-semibold">Bog'langalar ({registeredUsers.length})</h2>
            {loading ? (
              <div className="w-[100%] h-[30vh] mt-6 flex items-center justify-center">
                <div id="loader-sk" className="w-[50px] h-[50px]  rounded-full"></div>
              </div>
            ) : (
              <div className="space-y-4 mt-4">
                {registeredUsers.map((user) => (
                  <div key={user.id} className="p-4 bg-white shadow-lg rounded-md xs:flex block justify-between items-center">
                    <div>
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <p className="text-gray-700 mt-2">{user.phone}</p>
                      <p className="text-gray-500 mt-2 text-sm">
                        Vaqt: {formatDate(user.registeredAt)}
                      </p>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={() => handleCopyPhone(user.phone)}
                        className="text-blue-500 hover:text-blue-700 xs:mt-0 mt-4 bg-slate-300 py-2 px-4 rounded-md"
                      >
                        Nusxalash
                      </button>
                      <button
                        onClick={() => deleteUser(user.id, "user")}
                        className="text-red-500 hover:text-red-700 xs:mt-0 mt-4 bg-slate-300 py-2 px-4 rounded-md"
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
            <h2 className="text-2xl font-semibold">Fikrlar ({comments.length})</h2>
            {loading ? (
              <div className="w-[100%] h-[30vh] mt-6 flex items-center justify-center">
                <div id="loader-sk" className="w-[50px] h-[50px]  rounded-full"></div>
              </div>
            ) : (
              <div className="space-y-4 mt-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 bg-white shadow-lg rounded-md">
                    <h3 className="text-xl font-semibold">{comment.name}</h3>
                    <p className="text-gray-700 mt-2">{comment.feedback}</p>
                    <p className="text-gray-500 mt-2 text-sm">
                      Yozilgan: 
                    </p>
                    <div className="flex space-x-4 mt-2">
                      <button
                        onClick={() => deleteComment(comment.id, "comment")}
                        className="text-red-500 hover:text-red-700 py-2 px-6 bg-slate-200 rounded-md mt-2"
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
