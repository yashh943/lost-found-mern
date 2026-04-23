import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({
    itemName: "",
    description: "",
    type: "Lost",
    location: "",
    date: "",
    contactInfo: ""
  });

  const navigate = useNavigate();

  // Fetch items
  const fetchItems = async () => {
    const res = await API.get("/items");
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add item
  const handleAdd = async (e) => {
    e.preventDefault();
    await API.post("/items", form);
    setForm({
      itemName: "",
      description: "",
      type: "Lost",
      location: "",
      date: "",
      contactInfo: ""
    });
    fetchItems();
  };

  // Delete item
  const handleDelete = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container mt-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📦 Lost & Found Dashboard</h2>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Add Item Card */}
      <div className="card p-4 mb-4">
        <h5 className="mb-3">➕ Add New Item</h5>

        <form onSubmit={handleAdd}>
          <input
            className="form-control mb-2"
            name="itemName"
            placeholder="Item Name"
            value={form.itemName}
            onChange={handleChange}
          />

          <input
            className="form-control mb-2"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <select
            className="form-control mb-2"
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>

          <input
            className="form-control mb-2"
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
          />

          <input
            className="form-control mb-2"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            name="contactInfo"
            placeholder="Contact Info"
            value={form.contactInfo}
            onChange={handleChange}
          />

          <button className="btn btn-success w-100">
            Add Item
          </button>
        </form>
      </div>

      {/* Items List */}
      {items.length === 0 ? (
        <p className="text-center">No items found</p>
      ) : (
        items.map((item) => (
          <div key={item._id} className="card p-3 mb-3">
            <h5 className="fw-bold">📌 {item.itemName}</h5>
            <p>{item.description}</p>

            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>📍 Location:</strong> {item.location}</p>
            <p><strong>📅 Date:</strong> {item.date?.substring(0,10)}</p>
            <p><strong>📞 Contact:</strong> {item.contactInfo}</p>

            <button
              className="btn btn-danger btn-sm mt-2"
              onClick={() => handleDelete(item._id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;