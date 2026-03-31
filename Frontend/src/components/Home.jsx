import { useState, useEffect } from "react";

function Home() {
  const BASE_URL = "http://localhost:8000/pages";
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    joinDate: new Date().toISOString().split("T")[0],
  });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`${BASE_URL}`);
      const json = await res.json();
      setData(json);
    })();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, role, department, joinDate } = form;

    if (!name || !email || !phone || !role || !department || !joinDate) {
      alert("Please fill all the fields before submitting.");
      return; // stop submission
    }

    if (editId === null) {
      await fetch(`${BASE_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`${BASE_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditId(null);
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      role: "",
      department: "",
      joinDate: "",
    });

    const res = await fetch(`${BASE_URL}`);
    const json = await res.json();
    setData(json);
  };

  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    const res = await fetch(`${BASE_URL}`);
    const json = await res.json();
    setData(json);
  };

  const handleEdit = (user) => {
    setEditId(user._id);
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      role: user.role || "",
      department: user.department || "",
      joinDate: user.joinDate || "",
    });
  };

  const filteredData = data.filter((user) => {
    const keyword = search.toLowerCase();

    return (
      user.name?.toLowerCase().includes(keyword) ||
      user.email?.toLowerCase().includes(keyword) ||
      user.phone?.toString().includes(keyword) ||
      user.role?.toLowerCase().includes(keyword) ||
      user.department?.toLowerCase().includes(keyword)
    );
  });

  return (
    <div
      style={{
        width: "70%",
        margin: "auto",
        marginTop: "40px",
        fontFamily: "Inter, Arial, sans-serif",
        color: "#333",
        paddingBottom: "100px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "28px",
          fontWeight: "700",
          color: "#2c3e50",
        }}
      >
        Employee Management System
      </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <p
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontSize: "1.13rem",
            width: "85%",
            color: "#7d7d7dff",
            lineHeight: 1.5,
          }}
        >
          Perfect for HR teams and small businesses to save time and manage employees. Streamline Employee Management Effortlessly. Keep your team’s
          roles, departments, and join dates organized—all in one place.
        </p>
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#ffffff",
          padding: "25px",
          borderRadius: "12px",
          marginBottom: "25px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          border: "1px solid #e5e5e5",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
        }}
      >
        {/* Name */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              width: "95%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              padding: "12px",
              width: "95%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Phone */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Phone
          </label>
          <input
            type="text"
            name="phone"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange}
            style={{
              padding: "12px",
              width: "95%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Role */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Role
          </label>
          <input
            type="text"
            name="role"
            placeholder="Enter role"
            value={form.role}
            onChange={handleChange}
            style={{
              padding: "12px",
              width: "95%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>

        {/* Department */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Department
          </label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            style={{
              padding: "12px",
              width: "100%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          >
            <option value="">Select</option>
            <option value="Software Development">Software Development</option>
            <option value="IT Operations">IT Operations</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Data & Analytics">Data & Analytics</option>
            <option value="IT Support">IT Support</option>
            <option value="Product Management">Product Management</option>
            <option value="Marketing">Marketing</option>
            <option value="Publication Support">Publication Support</option>
          </select>
        </div>

        {/* Join Date */}
        <div style={{ marginBottom: "15px" }}>
          <label
            style={{ display: "block", marginBottom: "5px", fontWeight: "600" }}
          >
            Join Date
          </label>
          <input
            type="date"
            name="joinDate"
            value={form.joinDate}
            onChange={handleChange}
            style={{
              padding: "12px",
              width: "95%",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              outline: "none",
              fontSize: "15px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "13px 14px",
            width: "100%",
            background: "#1e90ff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            gridColumn: "1 / -1",
          }}
        >
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <div>
        <div
          style={{
            float: "right",
            marginBottom: "18px",
            width: "33%",
            height: "32px",
            outline: "none",
            padding: "8px",
            border: "1px solid #c3b6b6ff",
            display: "flex",
            alignItems: "center",
            borderRadius: "5px",
            boxShadow: "1px 1px 1px gray",
            marginRight: "5px",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "23px", marginLeft: "8px", fill: "#484646ff" }}
            viewBox="0 0 640 640"
          >
            <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
          </svg>
          <input
            type="search"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              height: "47px",
              outline: "none",
              padding: "10px",
              border: "none",
              fontSize: "16px",
              letterSpacing: "1px",
              marginLeft: "3px",
            }}
          />
        </div>
      </div>

      {/* TABLE */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          border: "1px solid #e5e5e5",
        }}
      >
        <thead>
          <tr
            style={{
              background: "#e6e6e6ff",
              borderBottom: "1px solid #ddd",
              letterSpacing: "0.5px",
            }}
          >
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Name
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Email
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Phone
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Role
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Department
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Join Date
            </th>
            <th
              style={{
                padding: "16px",
                fontWeight: "700",
                color: "#444",
                textTransform: "uppercase",
                fontSize: "13px",
              }}
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((user) => (
            <tr key={user._id} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.name}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.email}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.phone}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.role}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.department}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                {user.joinDate.split("T")[0].split("-").reverse().join("-")}
              </td>
              <td style={{ padding: "16px", textAlign: "center" }}>
                <button
                  onClick={() => handleEdit(user)}
                  style={{
                    marginRight: "10px",
                    padding: "8px 14px",
                    background: "#f39c12",
                    border: "none",
                    color: "white",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user._id)}
                  style={{
                    padding: "8px 14px",
                    background: "#e74c3c",
                    border: "none",
                    color: "white",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
