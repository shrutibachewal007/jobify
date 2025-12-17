/*import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!form.fullname || !form.email || !form.password) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    if (form.password.length < 6) {
      alert("⚠️ Password must be at least 6 characters!");
      return;
    }

    // Save user in LocalStorage
    localStorage.setItem("jobifyUser", JSON.stringify(form));

    alert("✅ Signup Successful! You can now log in.");

    // Reset form
    setForm({ fullname: "", email: "", password: "" });
  }

  return (
    <section className="signup-page">
      <h2>Create Your Jobify Account</h2>

      <form className="signup-form" onSubmit={handleSubmit}>
        <label>
          Full Name*
          <input
            type="text"
            name="fullname"
            value={form.fullname}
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
          Password*
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <button className="apply-btn">Signup</button>
      </form>
    </section>
  );
}
  */

import { useState } from "react";

export default function Signup() {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (
      !form.fullname ||
      !form.email ||
      !form.mobile ||
      !form.dob ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    // Mobile number validation
    if (form.mobile.length !== 10) {
      alert("⚠️ Mobile number must be 10 digits!");
      return;
    }

    if (form.password.length < 6) {
      alert("⚠️ Password must be at least 6 characters!");
      return;
    }

    // Password match validation
    if (form.password !== form.confirmPassword) {
      alert("⚠️ Password and Confirm Password must match!");
      return;
    }

    // Save user in LocalStorage
    const userData = {
      fullname: form.fullname,
      email: form.email,
      mobile: form.mobile,
      dob: form.dob,
      gender: form.gender,
      password: form.password,
    };

    localStorage.setItem("jobifyUser", JSON.stringify(userData));

    alert("✅ Signup Successful! You can now log in.");

    // Reset form
    setForm({
      fullname: "",
      email: "",
      mobile: "",
      dob: "",
      gender: "",
      password: "",
      confirmPassword: "",
    });
  }

  return (
    <section className="signup-page">
      <h2>Create Your Jobify Account</h2>

      <form className="signup-form" onSubmit={handleSubmit}>

        <label>
          Full Name*
          <input
            type="text"
            name="fullname"
            value={form.fullname}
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
          Mobile Number*
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            maxLength="10"
            required
          />
        </label>

        <label>
          Date of Birth (DOB)*
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Gender (optional)
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label>
          Password*
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Confirm Password*
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </label>

        <button className="apply-btn">Signup</button>
      </form>
    </section>
  );
}

