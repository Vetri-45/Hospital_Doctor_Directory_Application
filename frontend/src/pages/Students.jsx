import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DoctorForm from "../components/DoctorForm";

function Students() {
  const { isAdmin } = useAuth();
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadStudents = async () => {
    try {
      const { data } = await api.get("/doctors");
      setStudents(data);
      setError("");
    } catch {
      setError("Could not load ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSave = async (student) => {
    try {
      if (editing) {
        await api.put(`/doctors/${editing.id}`, student);
      } else {
        await api.post("/doctors", student);
      }
      setEditing(null);
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.response?.status === 403 ? "Only admins can do this" : "Save failed");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this ?")) return;
    try {
      await api.delete(`/doctors/${id}`);
      await loadStudents();
    } catch (err) {
      setError(err.response?.status === 403 ? "Only admins can do this" : "Delete failed");
    }
  };

  return (
    <div>
      <h2>Doctors</h2>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <DoctorForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : students.length === 0 ? (
        <p>No Doctors yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>DoctorName</th>
              <th>Phone</th>
              <th>Avail.Days</th>
              <th>Specialization</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.doctorName}</td>
                <td>{s.phone}</td>
                <td>{s.availDays}</td>
                <td>{s.specialization}</td>
                {isAdmin && (
                  <td className="row">
                    <button className="secondary" onClick={() => setEditing(s)}>Edit</button>
                    <button className="danger" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Students