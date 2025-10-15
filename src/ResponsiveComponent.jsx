import React, { useState, useEffect } from "react";

const ResponsiveComponent = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Detect screen resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Example student info
  const student = {
    name: "John Doe",
    course: "React Development",
    grade: "A+",
  };

  const containerStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    maxWidth: "600px",
    margin: "30px auto",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)",
  };

  const infoBox = {
    padding: "10px 20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  };

  return (
    <div style={containerStyle}>
      <div style={infoBox}>
        <strong>Name:</strong> {student.name}
      </div>
      <div style={infoBox}>
        <strong>Course:</strong> {student.course}
      </div>
      <div style={infoBox}>
        <strong>Grade:</strong> {student.grade}
      </div>
    </div>
  );
};

export default ResponsiveComponent;
