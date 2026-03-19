import { useState, useEffect } from "react";
import axios from "axios";

export default function HTTPMethodsDemo() {
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formValues, setFormValues] = useState({ name: "", email: "" });

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this record?");
    if (confirmDelete) {
      setData(data.filter((item) => item.id !== id));
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormValues({ name: item.name, email: item.email });
  };

  const handleSave = (id) => {
    setData(
      data.map((item) =>
        item.id === id ? { ...item, ...formValues } : item
      )
    );
    setEditingId(null);
    setFormValues({ name: "", email: "" });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormValues({ name: "", email: "" });
  };

  return (
    <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>
              {editingId === item.id ? (
                <input
                  type="text"
                  value={formValues.name}
                  onChange={(e) =>
                    setFormValues({ ...formValues, name: e.target.value })
                  }
                />
              ) : (
                item.name
              )}
            </td>
            <td>
              {editingId === item.id ? (
                <input
                  type="text"
                  value={formValues.email}
                  onChange={(e) =>
                    setFormValues({ ...formValues, email: e.target.value })
                  }
                />
              ) : (
                item.email
              )}
            </td>
            <td>
              {editingId === item.id ? (
                <>
                  <button onClick={() => handleSave(item.id)}>Save</button>
                  <button onClick={handleCancel}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEdit(item)}>Edit</button>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
