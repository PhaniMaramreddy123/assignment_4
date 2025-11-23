import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Support",
    message: "",
    contactMethod: "",
    bestTime: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const firstInvalidRef = useRef(null);

  const validate = () => {
    const newErrors = {};
    if (!form.name || form.name.length < 2) newErrors.name = "Name must be at least 2 characters.";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Valid email required.";
    if (form.phone && !/^\d{10}$/.test(form.phone)) newErrors.phone = "Phone must be 10 digits.";
    if (!form.message || form.message.length < 20) newErrors.message = "Message must be 20+ characters.";
    if (!form.contactMethod) newErrors.contactMethod = "Select contact method.";
    if (!form.agree) newErrors.agree = "You must agree to terms.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstKey = Object.keys(newErrors)[0];
      firstInvalidRef.current[firstKey].focus();
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    navigate("/thank-you", { state: { name: form.name } });

    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "Support",
      message: "",
      contactMethod: "",
      bestTime: "",
      agree: false,
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  firstInvalidRef.current = {};

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "30px auto",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        background: "#fff",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          ref={(el) => (firstInvalidRef.current.name = el)}
          style={inputStyle}
        />
        {errors.name && <p style={errorStyle}>{errors.name}</p>}

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          ref={(el) => (firstInvalidRef.current.email = el)}
          style={inputStyle}
        />
        {errors.email && <p style={errorStyle}>{errors.email}</p>}

        <input
          name="phone"
          placeholder="Phone (optional)"
          value={form.phone}
          onChange={handleChange}
          ref={(el) => (firstInvalidRef.current.phone = el)}
          style={inputStyle}
        />
        {errors.phone && <p style={errorStyle}>{errors.phone}</p>}

        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Support</option>
          <option>Sales</option>
          <option>Feedback</option>
          <option>Other</option>
        </select>

        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          ref={(el) => (firstInvalidRef.current.message = el)}
          style={{ ...inputStyle, height: "100px", resize: "vertical" }}
        />
        {errors.message && <p style={errorStyle}>{errors.message}</p>}

        <div style={{ marginTop: "10px", marginBottom: "10px" }}>
          <p style={{ marginBottom: "6px", fontWeight: "bold" }}>Preferred Contact Method:</p>

          <label style={radioStyle}>
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={form.contactMethod === "Email"}
              onChange={handleChange}
              ref={(el) => (firstInvalidRef.current.contactMethod = el)}
            />
            Email
          </label>

          <label style={radioStyle}>
            <input
              type="radio"
              name="contactMethod"
              value="Phone"
              checked={form.contactMethod === "Phone"}
              onChange={handleChange}
            />
            Phone
          </label>
        </div>
        {errors.contactMethod && <p style={errorStyle}>{errors.contactMethod}</p>}

        <input
          name="bestTime"
          type="time"
          value={form.bestTime}
          onChange={handleChange}
          style={inputStyle}
        />

        <label style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            ref={(el) => (firstInvalidRef.current.agree = el)}
            style={{ marginRight: "8px" }}
          />
          Agree to Terms
        </label>
        {errors.agree && <p style={errorStyle}>{errors.agree}</p>}

        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "15px",
            fontSize: "16px",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const errorStyle = {
  color: "red",
  marginTop: "5px",
  fontSize: "14px",
};

const radioStyle = {
  marginRight: "15px",
  fontSize: "15px",
};

export default Contact;
