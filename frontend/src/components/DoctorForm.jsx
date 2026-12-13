
import { useState } from "react";

const emptyForm = {
  doctorName: "",
  phone: "",
  specialization: "",
  availDays: ""
};

function DoctorForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          doctorName: initial.doctorName ?? "",
          phone: initial.phone ?? "",
          specialization: initial.specialization ?? "",
          availDays: initial.availDays ?? ""
        }
      : emptyForm
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ok = await onSave(form);

    if (ok && !initial) {
      setForm({ ...emptyForm });
    }
  };

  return (
    <form className="card doctor-form" onSubmit={handleSubmit}>
      <h3>
        {initial ? `Edit Doctor #${initial.id}` : "Add Doctor"}
      </h3>

      <input
        name="doctorName"
        placeholder="Doctor Name"
        value={form.doctorName}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <input
        name="specialization"
        placeholder="Specialization"
        value={form.specialization}
        onChange={handleChange}
        required
      />

      <input
        name="availDays"
  type="text"
  placeholder="Available Days"
  value={form.availDays}
  onChange={handleChange}
  required
      />

      <div className="row">
        <button type="submit">
          {initial ? "Update Doctor" : "Add Doctor"}
        </button>

        {initial && (
          <button
            type="button"
            className="secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default DoctorForm;
