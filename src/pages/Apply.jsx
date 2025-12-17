/*import { useState } from "react";

export default function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    resume: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.resume) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    alert(`✅ Application Sent!\nThank you, ${form.name}`);
    setForm({ name: "", email: "", resume: "", message: "" });
  }

  return (
    <section className="apply-page">
      <h2>Apply for Job</h2>

      <form onSubmit={handleSubmit} className="apply-form">
        <label>
          Full Name*
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email*
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Resume Link*
          <input
            type="url"
            name="resume"
            value={form.resume}
            onChange={handleChange}
            placeholder="Google Drive / LinkedIn / Portfolio link"
            required
          />
        </label>

        <label>
          Message (optional)
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />
        </label>

        <button className="apply-btn">Submit Application</button>
      </form>
    </section>
  );
}
*/

import { useState } from "react";

export default function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    resume: null,   // file stored here
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  // ⭐ Handle resume upload
  function handleResumeUpload(e) {
    const file = e.target.files[0];
    setForm({ ...form, resume: file });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.resume) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    alert(`
      ✅ Application Sent Successfully!
      Name: ${form.name}
      Email: ${form.email}
      Resume: ${form.resume.name}
    `);

    setForm({
      name: "",
      email: "",
      resume: null,
      message: "",
    });

    // Optional: Clear file input field
    e.target.reset();
  }

  return (
    <section className="apply-page">
      <h2>Apply for Job</h2>

      <form onSubmit={handleSubmit} className="apply-form">

        <label>
          Full Name*
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email*
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Upload Resume (PDF/DOC)*
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeUpload}
            required
          />
        </label>

        {/* Show selected file name */}
        {form.resume && (
          <p style={{ fontSize: "0.9rem", color: "var(--text-light)" }}>
            Selected File: <strong>{form.resume.name}</strong>
          </p>
        )}

        <label>
          Message (optional)
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
          />
        </label>

        <button className="apply-btn">Submit Application</button>
      </form>
    </section>
  );
}
