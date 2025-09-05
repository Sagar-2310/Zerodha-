import React, { useState } from "react";

function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    let eObj = {};

    if (!form.fullName.trim()) eObj.fullName = "Full name required";
    if (!/^[\\w.%+-]+@[\\w.-]+\\.[A-Za-z]{2,}$/.test(form.email))
      eObj.email = "Enter a valid email";
    if (!/^\\d{10}$/.test(form.mobile))
      eObj.mobile = "Mobile should be 10 digits";
    if (form.password.length < 6)
      eObj.password = "Password must be at least 6 chars";

    if (Object.keys(eObj).length) return setErrors(eObj);

    alert("Form submitted (Here you’d call API)");
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Zerodha Signup
        </h2>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        {errors.fullName && <p style={{ color: "red" }}>{errors.fullName}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        {errors.mobile && <p style={{ color: "red" }}>{errors.mobile}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#1e88e5",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;
