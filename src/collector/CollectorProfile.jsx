// CollectorProfile.jsx
import React, { useState } from "react";
import { FaUser } from "react-icons/fa";

const CollectorProfile = () => {
  const [profile, setProfile] = useState({
    name: "Juan Dela Cruz",
    email: "juan.collector@example.com",
    phone: "09123456789",
    collectorId: "COL-001",
  });

  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Placeholder: connect to API to save profile and password
    alert("Profile updated successfully!");
    setPassword(""); // reset password field
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <FaUser /> My Profile
      </h2>

      <form className="grid grid-cols-1 gap-4" onSubmit={handleSave}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="border px-2 py-1 rounded w-full mt-1"
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className="border px-2 py-1 rounded w-full mt-1"
          />
        </label>

        <label>
          Phone:
          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            className="border px-2 py-1 rounded w-full mt-1"
          />
        </label>

        <label>
          Collector ID:
          <input
            type="text"
            name="collectorId"
            value={profile.collectorId}
            disabled
            className="border px-2 py-1 rounded w-full mt-1 bg-gray-100 cursor-not-allowed"
          />
        </label>

        <label>
          New Password:
          <input
            type="password"
            placeholder="Leave blank to keep current password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border px-2 py-1 rounded w-full mt-1"
          />
        </label>

        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-32 mt-2">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default CollectorProfile;