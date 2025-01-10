import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify"; // ToastContainer import qilindi
import "react-toastify/dist/ReactToastify.css";
import { db } from "../firebase";
import { collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

// Modal komponenti
const Modal = ({ show, onClose, onSave, feedback }) => {
  const [newFeedback, setNewFeedback] = useState(feedback);

  const handleSave = () => {
    onSave(newFeedback);
    onClose();
  };

  return (
    show && (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-md shadow-lg w-96">
          <h3 className="text-xl font-semibold mb-4">Izohni tahrirlash</h3>
          <textarea
            value={newFeedback}
            onChange={(e) => setNewFeedback(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md mb-4"
            rows="4"
          />
          <div className="flex justify-end space-x-4">
            <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md">Yopish</button>
            <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded-md">Saqlash</button>
          </div>
        </div>
      </div>
    )
  );
};

const AdminPanel = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedComment, setSelectedComment] = useState(null);

  const fetchComments = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collection(db, "comments"));
    const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setComments(data);
    setLoading(false);
  };

  const deleteComment = async (id) => {
    try {
      await deleteDoc(doc(db, "comments", id));
      fetchComments();
      toast.success("Izoh muvaffaqiyatli o'chirildi"); // Toastify bilan xabar
    } catch (error) {
      toast.error("Izohni o'chirishda xatolik"); // Toastify bilan xatolik xabari
    }
  };

  const updateComment = async (id, newFeedback) => {
    try {
      const commentRef = doc(db, "comments", id);
      await updateDoc(commentRef, { feedback: newFeedback });
      fetchComments();
      toast.success("Izoh muvaffaqiyatli yangilandi"); // Toastify bilan xabar
    } catch (error) {
      toast.error("Izohni yangilashda xatolik"); // Toastify bilan xatolik xabari
    }
  };

  const handleUpdateClick = (comment) => {
    setSelectedComment(comment);
    setIsModalOpen(true);
  };

  // Kun va soatni ko'rsatish
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleString();
  };

  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 mb-12 mt-20">
      <h1 className="text-3xl font-semibold text-center">Admin Panel</h1>
      <p className="text-center mt-2">{getCurrentTime()}</p>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold">Fikrlar soni: {comments.length}</h2>

        <div className="mt-4 space-y-4">
          {loading ? (
            <p className="text-center">Loading...</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="p-4 bg-white shadow-lg rounded-md">
                <h3 className="text-xl font-semibold">{comment.name}</h3>
                <p className="text-gray-700">{comment.feedback}</p>
                <div className="mt-4 space-x-4">
                  <button
                    className="text-blue-500 hover:text-blue-700"
                    onClick={() => handleUpdateClick(comment)}
                  >
                    Tahrirlash
                  </button>
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => deleteComment(comment.id)}
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <Modal
          show={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={(newFeedback) => {
            updateComment(selectedComment.id, newFeedback);
          }}
          feedback={selectedComment?.feedback || ""}
        />
      )}

      {/* ToastContainer komponentini qo‘shish */}
      <ToastContainer />
    </div>
  );
};

export default AdminPanel;
