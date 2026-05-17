// SubmitReport.jsx
import React from "react";
import { FaEnvelope } from "react-icons/fa";

const SubmitReport = () => {
  return (
    <div className="bg-white shadow rounded-lg p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaEnvelope /> Submit Report / Request</h2>
      <form className="grid grid-cols-1 gap-4">
        <input type="text" placeholder="Title" className="border px-2 py-1 rounded w-full" />
        <textarea placeholder="Description" className="border px-2 py-1 rounded w-full" rows="4" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-32">Submit</button>
      </form>
    </div>
  );
};

export default SubmitReport;