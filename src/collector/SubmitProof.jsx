// SubmitProof.jsx
import React, { useState } from "react";
import { FaUpload, FaCheckCircle } from "react-icons/fa";

const SubmitProof = () => {
  const [selectedRoute, setSelectedRoute] = useState("");
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  // Dummy list of routes assigned today
  const routes = [
    { id: 1, name: "Zone 1 - 8:00 AM" },
    { id: 2, name: "Zone 2 - 10:00 AM" },
    { id: 3, name: "Zone 3 - 1:00 PM" },
  ];

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRoute || files.length === 0) {
      alert("Please select a route and upload at least one photo.");
      return;
    }

    // Placeholder: send selectedRoute, notes, and files to backend API
    console.log("Submitting proof:", { selectedRoute, notes, files });
    setSubmitted(true);
    // Reset form
    setSelectedRoute("");
    setNotes("");
    setFiles([]);
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <FaUpload /> Submit Proof of Collection
      </h2>

      {submitted && (
        <div className="bg-green-100 text-green-800 px-3 py-2 rounded mb-4 flex items-center gap-2">
          <FaCheckCircle /> Proof submitted successfully!
        </div>
      )}

      <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
        <label>
          Select Route:
          <select
            className="border px-2 py-1 rounded w-full mt-1"
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
          >
            <option value="">-- Select a route --</option>
            {routes.map((route) => (
              <option key={route.id} value={route.name}>
                {route.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Notes / Comments:
          <textarea
            placeholder="Optional notes about this collection"
            className="border px-2 py-1 rounded w-full mt-1"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>

        <label>
          Upload Photos:
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="border px-2 py-1 rounded w-full mt-1"
          />
        </label>

        {files.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {files.map((file, index) => (
              <span key={index} className="bg-gray-100 px-2 py-1 rounded text-sm">
                {file.name}
              </span>
            ))}
          </div>
        )}

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-32">
          Submit
        </button>
      </form>
    </div>
  );
};

export default SubmitProof;