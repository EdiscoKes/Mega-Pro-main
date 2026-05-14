import React, { useEffect, useState } from "react";
import api from "../../api/api";

const AdminSemesters = () => {
  const [semesters, setSemesters] = useState([]);
  const [name, setName] = useState("");

  const loadSemesters = () => {
    api.get("/grade-page/semesters")
      .then(res => setSemesters(res.data));
  };

  useEffect(() => {
    loadSemesters();
  }, []);

  const createSemester = () => {
    if (!name) return alert("Enter semester name");

    api.post("/grade-page/semesters", { name })
      .then(() => {
        setName("");
        loadSemesters();
      })
      .catch(() => alert("Failed to create"));
  };

  const deleteSemester = (id) => {
    if (!window.confirm("Delete this semester?")) return;

    api.delete(`/grade-page/semesters/${id}`)
      .then(() => loadSemesters())
      .catch(err => {
        alert(err.response?.data?.error || "Delete failed");
      });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Manage Semesters (Admin)</h2>

      {/* CREATE */}
      <div style={{ marginBottom: "20px" }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New Semester (e.g. Term 2)"
        />
        <button onClick={createSemester}>Add</button>
      </div>

      {/* LIST */}
      <ul>
        {semesters.map(s => (
          <li key={s.id} style={{ marginBottom: "10px" }}>
            {s.name}
            <button
              onClick={() => deleteSemester(s.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminSemesters;