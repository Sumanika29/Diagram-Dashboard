import React, { useState } from "react";

function UploadBox({ setImage }) {

  const [fileName, setFileName] = useState("");

  const handleUpload = (file) => {

    if (!file) return;

    const validTypes = ["image/png", "image/jpeg"];

    if (!validTypes.includes(file.type)) {
      alert("Only PNG or JPG images are allowed");
      return;
    }

    const url = URL.createObjectURL(file);

    setImage(url);
    setFileName(file.name);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (

    <div
      className="upload-box"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >

      <h3>Upload Diagram</h3>

      <p className="upload-hint">
        Drag & Drop image here or click to upload
      </p>

      <input
        type="file"
        accept="image/png,image/jpeg"
        onChange={handleInputChange}
      />

      {fileName && (
        <div className="file-name">
          Uploaded: {fileName}
        </div>
      )}

    </div>

  );

}

export default UploadBox;