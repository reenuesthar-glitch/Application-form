
import React, { useState } from "react";
import { validateRegister } from "../page/validateRegister";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    skills: "",
    address: "",
    agree: false,
    dob: "",
  });
  const [error, setError] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    age: "",
    address: "",
    agree: false,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name !== "agree") {
      setForm({ ...form, [name]: value });
    } else {
      setForm({ ...form, agree: e.target.checked });
    }
  };
  const handleValidate = (e) => {
    const { name, value } = e.target;
    setError({ ...error, [name]: "" });
    const err = validateRegister(name, value);
    if (err) {
      setError({ ...error, [name]: err });
    }
  };
  // const handleGender = (e) => {
  //   const { name, value, checked } = e.target;
  //   console.log(name, value, checked);
  // };
  const handleSubmit = (e) => {
    e.preventDefault();
    let err = {};
    for (let key in form) {
      const temp = validateRegister(key, form[key]);
      if (temp) {
        err[key] = temp;
      }
    }
    setError(err);
    console.log(err);
  };
  return (
    <div className="container mt-5">
      <div
        className="card p-4 shadow"
        style={{ maxWidth: "600px", margin: "auto" }}
      >
        <h3 className="text-center mb-4">Register</h3>
        <form noValidate onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className={`form-control ${
                error.username ? "border-danger" : ""
              }`}
              name="username"
              required
              placeholder="Enter username"
              value={form.username}
              onKeyDown={(e) => {
                if (!/^[A-Z]+$/.test(e.key)) {
                  e.preventDefault();
                }
              }}
              onChange={handleChange}
              onBlur={handleValidate}
            />
            {error.username && (
              <small className="text-danger">{error.username}</small>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              name="confirmPassword"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </div>

          {/* Age */}
          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              className="form-control"
              name="age"
              required
              placeholder="Enter age"
              value={form.age}
              onChange={handleChange}
              onKeyDown={(e) => {
                if (e.key === "e" || e.key === "E") {
                  e.preventDefault();
                }
              }}
            />
            {error.age && <small className="text-danger">{error.age}</small>}
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label className="form-label d-block">Gender</label>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === "Male"}
                onChange={handleChange}
              />
              <label className="form-check-label">Male</label>
            </div>
            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value="Female"
                checked={form.gender === "Female"}
                onChange={handleChange}
              />
              <label className="form-check-label">Female</label>
            </div>
          </div>

          {/* Skills */}
          <div className="mb-3">
            <label className="form-label">Skills</label>
            <select
              className="form-select"
              name="skills"
              value={form.skills}
              onChange={handleChange}
            >
              <option value="">Select skill</option>
              <option value="React">React</option>
              <option value="Node.js">Node.js</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
            </select>
          </div>

          {/* Address */}
          <div className="mb-3">
            <label className="form-label">Address</label>
            <textarea
              className="form-control"
              name="address"
              rows="3"
              placeholder="Enter your address"
              value={form.address}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Date of Birth */}
          <div className="mb-3">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />
          </div>

          {/* Checkbox */}
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              name="agree"
              value={form.agree}
              checked={form.agree}
              onChange={handleChange}
            />
            <label className="form-check-label">
              I agree to the terms and conditions
            </label>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
