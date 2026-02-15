import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const token = localStorage.getItem("token");

  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    notes: "",
  });

  useEffect(() => {
    if (!token) return;

    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://expense-tracker-1pm5.onrender.com/api/transactions",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setTransactions(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [token]);

  const filteredTransactions = transactions
    .filter((t) =>
      selectedCategory === "All" ? true : t.category === selectedCategory,
    )
    .filter((t) => t.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const totalExpense = filteredTransactions.reduce(
    (sum, t) => sum + Number(t.amount),
    0,
  );

  const categories = ["All", ...new Set(transactions.map((t) => t.category))];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        const res = await axios.put(
          `https://expense-tracker-1pm5.onrender.com/api/transactions/${editId}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setTransactions((prev) =>
          prev.map((t) => (t._id === editId ? res.data : t)),
        );
      } else {
        const res = await axios.post(
          "https://expense-tracker-1pm5.onrender.com/api/transactions",
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setTransactions((prev) => [...prev, res.data]);
      }

      resetForm();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://expense-tracker-1pm5.onrender.com/api/transactions/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setTransactions((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (transaction) => {
    setFormData({
      title: transaction.title,
      amount: transaction.amount,
      category: transaction.category,
      date: transaction.date.split("T")[0],
      notes: transaction.notes,
    });

    setEditId(transaction._id);
    setIsEditing(true);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      amount: "",
      category: "",
      date: "",
      notes: "",
    });

    setIsEditing(false);
    setEditId(null);
    setShowModal(false);
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <a
        href="https://github.com/Shivateja-24/expense-tracker"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-500"
      >
        Github
      </a>

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">
          Total: ₹{totalExpense.toFixed(2)}
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
        >
          + Add Transaction
        </button>
      </div>

      <div className="flex gap-4 mt-6">
        <input
          placeholder="Search title..."
          className="border p-2 rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-8">
        {filteredTransactions.length === 0 ? (
          <p className="text-gray-500">No transactions found.</p>
        ) : (
          filteredTransactions.map((t) => (
            <div key={t._id} className="bg-white shadow rounded-xl p-4">
              <h3 className="font-semibold text-lg">{t.title}</h3>
              <p className="text-gray-600">{t.category}</p>
              <p className="text-green-600 font-bold mt-2">₹{t.amount}</p>
              <p className="text-sm text-gray-400">
                {new Date(t.date).toLocaleDateString()}
              </p>

              <div className="flex justify-between mt-3">
                <button
                  onClick={() => handleEdit(t)}
                  className="text-blue-500 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(t._id)}
                  className="text-red-500 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96">
            <h2 className="text-xl font-semibold mb-4">
              {isEditing ? "Edit" : "Add"} Transaction
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              <input
                name="amount"
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              <input
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              <input
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              <textarea
                name="notes"
                placeholder="Notes"
                value={formData.notes}
                onChange={handleChange}
                className="border p-2 rounded"
              />

              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-gray-500"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-green-500 text-white px-4 py-2 rounded"
                >
                  {isEditing ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
