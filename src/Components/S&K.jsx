import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc, updateDoc, getDoc } from "firebase/firestore";
import copy from "clipboard-copy";

// Izohni yangilash funksiyasi
const handleEditComment = async (id, newFeedback) => {
  try {
    const commentRef = doc(db, "comments", id);
    await updateDoc(commentRef, { feedback: newFeedback });
    toast.success("Izoh muvaffaqiyatli yangilandi.");
  } catch (error) {
    toast.error("Izohni yangilashda xatolik yuz berdi.");
  }
};

// Izohni tahrirlash modali
const EditCommentModal = ({ show, onClose, onSave, feedback, setCurrentComment }) => (
  show && (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md shadow-lg w-96">
        <h3 className="text-xl font-semibold mb-4 text-center">Izohni tahrirlash</h3>
        <textarea
          value={feedback}
          onChange={(e) => setCurrentComment(e.target.value)}
          className="w-full h-32 p-2 border rounded-md mb-4"
        />
        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md">
            Bekor qilish
          </button>
          <button
            onClick={() => {
              onSave(feedback); 
              onClose();
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded-md"
          >
            Saqlash
          </button>
        </div>
      </div>
    </div>
  )
);

// Tasdiqlash modali (Foydalanuvchi yoki Izohni o'chirish uchun)
const ConfirmationModal = ({ show, onClose, onConfirm }) => (
  show && (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md shadow-lg w-96">
        <h3 className="text-xl font-semibold mb-4 text-center">
          Haqiqatan ham o'chirmoqchimisiz?
        </h3>
        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md">
            Bekor qilish
          </button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-500 text-white rounded-md">
            Ha, o'chirish
          </button>
        </div>
      </div>
    </div>
  )
);

const SK = () => {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isUserView, setIsUserView] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentComment, setCurrentComment] = useState("");

  // Foydalanuvchilar va izohlarni olish
  const fetchData = async () => {
    setLoading(true);
    try {
      const usersSnapshot = await getDocs(collection(db, "users"));
      const users = usersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRegisteredUsers(users);

      const commentsSnapshot = await getDocs(collection(db, "comments"));
      const feedbacks = commentsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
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

  // Tahrirlanayotgan izohni yangilash
  const handleSaveComment = (newFeedback) => {
    handleEditComment(deleteTargetId.id, newFeedback);
    setIsEditModalOpen(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-12">
      <h1 className="text-3xl font-semibold text-center mb-8">Admin Panel</h1>

      <div className="flex justify-center space-x-6 mb-8">
        <button
          onClick={() => setIsUserView(true)}
          className={`text-lg font-medium ${isUserView ? "text-blue-500" : "text-gray-500"} py-2 px-8 bg-gray-300 rounded-md`}
        >
          Foydalanuvchilar
        </button>
        <button
          onClick={() => setIsUserView(false)}
          className={`text-lg font-medium ${!isUserView ? "text-blue-500" : "text-gray-500"} py-2 px-8 bg-gray-300 rounded-md`}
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
                  <div key={user.id} className="p-4 bg-white shadow-lg rounded-md flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-semibold">{user.name}</h3>
                      <p className="text-gray-700">{user.phone}</p>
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
            <h2 className="text-2xl font-semibold">Fikrlar {comments.length}</h2>
            {loading ? (
              <p className="text-center">Yuklanmoqda...</p>
            ) : (
              <div className="space-y-4 mt-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 bg-white shadow-lg rounded-md">
                    <h3 className="text-xl font-semibold">{comment.name}</h3>
                    <p className="text-gray-700">{comment.feedback}</p>
                    <div className="flex space-x-4 mt-2">
                      {/* <button
                        onClick={() => {
                          setCurrentComment(comment.feedback);
                          setIsEditModalOpen(true);
                        }}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        Tahrirlash
                      </button> */}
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

      {/* Tasdiqlash modali */}
      <ConfirmationModal
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          if (deleteTargetId.type === "user") {
            deleteUser(deleteTargetId.id);
          } else if (deleteTargetId.type === "comment") {
            deleteComment(deleteTargetId.id);
          }
          setIsModalOpen(false);
        }}
      />

      {/* Izohni tahrirlash modali */}
      <EditCommentModal
        show={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveComment}
        feedback={currentComment}
        setCurrentComment={setCurrentComment}
      />

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default SK;
