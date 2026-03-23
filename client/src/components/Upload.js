import { useState } from "react";
import { uploadFile } from "../services/api";

function Upload({ refresh }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await uploadFile(formData);
      alert("Upload success");
      refresh();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="card p-3 mb-3">
      <input
        type="file"
        className="form-control mb-2"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button className="btn btn-primary" onClick={handleUpload}>
        Upload CSV
      </button>
    </div>
  );
}

export default Upload;