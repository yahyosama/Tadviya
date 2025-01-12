import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc, orderBy, query } from "firebase/firestore";
import copy from "clipboard-copy";

const formatDate = (date) => {
  return new Intl.DateTimeFormat("uz-UZ", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const SK = () => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isUserView, setIsUserView] = useState(true);  

  const fetchData = async () => {
    setLoading(true);
    try {
      const usersQuery = query(collection(db, "users"), orderBy("createdAt", "desc"));
      const usersSnapshot = await getDocs(usersQuery);
      const users = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(), // Firebase Timestamp'dan JavaScript Date formatiga o'tkazish
      }));
      setRegisteredUsers(users);

      const commentsQuery = query(collection(db, "comments"), orderBy("createdAt", "desc"));
      const commentsSnapshot = await getDocs(commentsQuery);
      const feedbacks = commentsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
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

  useEffect(() => {
    fetchData();
  }, []);

  console.log(comments);

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-12">
      <h1 className="text-3xl font-semibold text-center mb-8">Admin Panel</h1>

      <div className="flex justify-center space-x-6 mb-8">
        <button
          onClick={() => setIsUserView(true)}
          className={`text-lg font-medium ${isUserView ? "text-blue-500" : "text-gray-500"} xs:py-2 xs:px-8 px-0   xs:bg-gray-300 bg-[transparent] rounded-md`}
        >
          Foydalanuvchilar
        </button>
        <button
          onClick={() => setIsUserView(false)}
          className={`text-lg font-medium ${!isUserView ? "text-blue-500" : "text-gray-500"} xs:py-2 xs:px-8 px-0   xs:bg-gray-300 bg-[transparent] rounded-md ml-2`}
        >
          Fikrlar
        </button>
      </div>

      <div className="space-y-8 mb-14">
        {isUserView ? (
          <div>
            <h2 className="text-2xl font-semibold">Bog'langanlar {registeredUsers.length}</h2>
            {loading ? (
              <p className="text-center">Yuklanmoqda...</p>
            ) : (
              <div className="space-y-4 mt-4">
                {registeredUsers.map((user) => (
                  <div key={user.id} className="p-4 bg-white shadow-lg rounded-md">
                    <h3 className="text-xl font-semibold">{user.name}</h3>
                    <p className="text-gray-700 mt-2 mb-2">{user.phone}</p>
                    <p className="text-sm text-gray-500">
                      Qo'shilgan vaqt: {formatDate(user.createdAt)}
                    </p>
                    <div className="flex space-x-4 mt-2">
                      <button
                        onClick={() => copy(user.phone)}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        Nusxalash
                      </button>
                      <button
                        onClick={() => deleteUser(user.id)}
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
            <h2 className="text-2xl font-semibold">Fikrlar {comments.length}</h2>
            {loading ? (
              <p className="text-center">Yuklanmoqda...</p>
            ) : (
              <div className="space-y-4 mt-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 bg-white shadow-lg rounded-md">
                    <h3 className="text-xl font-semibold">{comment.name}</h3>
                    <p className="text-gray-700">{comment.feedback}</p>
                    <p className="text-sm text-gray-500">
                      Qo'shilgan vaqt: {formatDate(comment.createdAt)}
                    </p>
                    <div className="flex space-x-4 mt-2">
                      <button
                        onClick={() => deleteComment(comment.id)}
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
