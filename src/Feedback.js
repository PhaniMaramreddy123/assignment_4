import React, { useRef, useState } from "react";

function Feedback() {
  const nicknameRef = useRef();
  const ratingRef = useRef();
  const recommendRef = useRef();
  const commentsRef = useRef();

  const [summary, setSummary] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      nickname: nicknameRef.current.value,
      rating: ratingRef.current.value,
      recommend: recommendRef.current.checked,
      comments: commentsRef.current.value,
    };

    if (!data.rating) {
      alert("Rating is required");
      return;
    }

    setSummary(data);
  };

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "40px auto",
        padding: "25px",
        borderRadius: "12px",
        background: "#ffffff",
        boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "25px" }}>
        Feedback (Uncontrolled Form)
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Nickname */}
        <input
          type="text"
          placeholder="Nickname"
          ref={nicknameRef}
          style={inputStyle}
        />

        {/* Rating */}
        <label style={labelStyle}>Rating (1–5):</label>
        <select ref={ratingRef} style={inputStyle}>
          <option value="">Select rating</option>
          <option value="1">1 - Very Bad</option>
          <option value="2">2 - Bad</option>
          <option value="3">3 - Okay</option>
          <option value="4">4 - Good</option>
          <option value="5">5 - Excellent</option>
        </select>

        {/* Recommend */}
        <label style={{ display: "flex", alignItems: "center", marginTop: "15px" }}>
          <input
            type="checkbox"
            ref={recommendRef}
            style={{ marginRight: "8px" }}
          />
          Would Recommend?
        </label>

        {/* Comments */}
        <textarea
          placeholder="Comments"
          ref={commentsRef}
          style={{ ...inputStyle, height: "120px", resize: "vertical" }}
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
            fontSize: "16px",
          }}
        >
          Submit
        </button>
      </form>

      {/* Summary Box */}
      {summary && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            borderRadius: "10px",
            background: "#f7f7f7",
            border: "1px solid #ddd",
          }}
        >
          <h3>Submitted Feedback</h3>
          <p><strong>Nickname:</strong> {summary.nickname}</p>
          <p><strong>Rating:</strong> {summary.rating}</p>
          <p><strong>Recommend:</strong> {summary.recommend ? "Yes" : "No"}</p>
          <p><strong>Comments:</strong> {summary.comments}</p>
        </div>
      )}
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

const labelStyle = {
  marginTop: "20px",
  fontWeight: "bold",
  display: "block",
};

export default Feedback;

