import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import DoctorForm from "../components/DoctorForm";

function Doctor() {
  const { isAdmin } = useAuth();

  const [doctor, setDoctor] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadDoctor = useCallback(async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/doctors");

      if (!Array.isArray(data)) {
        throw new Error("Invalid doctor data received");
      }

      setDoctor(data);
      setError("");
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in to view doctors."
          : "Could not load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDoctor();
  }, [loadDoctor]);

  const handleSave = async (doctorData) => {
    try {
      if (editing) {
        await api.put(`/doctors/${editing.id}`, doctorData);
      } else {
        await api.post("/doctors", doctorData);
      }

      setEditing(null);
      setError("");
      await loadDoctor();

      return true;
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in again."
          : err.response?.status === 403
          ? "Only admins can add or update doctors."
          : "Failed to save doctor. Please try again."
      );

      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) {
      return;
    }

    try {
      await api.delete(`/doctors/${id}`);
      setError("");
      await loadDoctor();
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in again."
          : err.response?.status === 403
          ? "Only admins can delete doctors."
          : "Failed to delete doctor. Please try again."
      );
    }
  };

  return (
    <div>
      <h2 className="doc">Doctors</h2>

      {error && <p className="error">{error}</p>}

      <div className="doctor-layout">
        {/* LEFT SIDE: Doctor Form (admin only) */}
        {isAdmin && (
          <DoctorForm
            key={editing?.id ?? "new"}
            initial={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        )}

        {/* RIGHT SIDE: Doctor Table */}
        <div className="doctor-table-wrapper">
          {loading ? (
            <p>Loading doctors...</p>
          ) : error && doctor.length === 0 ? (
            <p>
              <button type="button" onClick={loadDoctor}>
                Retry
              </button>
            </p>
          ) : doctor.length === 0 ? (
            <p>No doctors found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Doctor Name</th>
                  <th>Phone</th>
                  <th>Available Days</th>
                  <th>Specialization</th>
                  {isAdmin && <th>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {doctor.map((d) => (
                  <tr key={d.id}>
                    <td>{d.id}</td>
                    <td>{d.doctorName}</td>
                    <td>{d.phone}</td>
                    <td>{d.availDays}</td>
                    <td>{d.specialization}</td>

                    {isAdmin && (
                      <td>
                        <div className="row">
                          <button
                            type="button"
                            className="secondary"
                            onClick={() => setEditing(d)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="danger"
                            onClick={() => handleDelete(d.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Doctor;