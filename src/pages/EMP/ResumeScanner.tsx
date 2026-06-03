import React, { useState } from "react";

const ResumeScanner = () => {
  const [resume, setResume] = useState<File | null>(null);

  const handleUpload = () => {
    console.log(resume);
  };

  return (
    <div className="card p-4">

      <h3>Resume Scanner</h3>

      <input
        type="file"
        className="form-control my-3"
        onChange={(e) =>
          setResume(e.target.files?.[0] || null)
        }
      />

      <button
        className="btn btn-primary"
        onClick={handleUpload}
      >
        Scan Resume
      </button>

    </div>
  );
};

export default ResumeScanner;