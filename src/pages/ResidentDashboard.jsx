import React, { useState } from "react";
import {
  FaHome,
  FaCalendarAlt,
  FaBullhorn,
  FaBell,
  FaUser,
  FaPaperPlane,
  FaTruck,
  FaSignOutAlt
} from "react-icons/fa";
import ResidentDash from "../resident/ResidentDash";
import CollectionSchedule from "../resident/CollectionSchedule";
import Notifications from "../resident/Notification";
import SubmitReport from "../resident/SubmitReport";
import Announcements from "../resident/Announcements";
import ResidentProfile from "../resident/ResidentProfile";
export default function ResidentDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return <ResidentDash />;
      case "Collection Schedule":
        return <CollectionSchedule />;
      case "Announcements":
        return <Announcements />;
      case "Notifications":
        return <Notifications />;
      case "Submit Report":
        return <SubmitReport />;
      case "Profile":
        return <ResidentProfile />;
      default:
        return <ResidentDash />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-green-800 text-white flex flex-col">
        <div className="p-4 bg-green-700 flex items-center gap-3">
          <FaTruck size={26} />
          <h1 className="font-bold text-sm">Waste Track</h1>
        </div>

        <nav className="flex-1 p-4 space-y-3 text-sm">
          <SidebarItem icon={<FaHome />} label="Dashboard" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaCalendarAlt />} label="Collection Schedule" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaBullhorn />} label="Announcements" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaBell />} label="Notifications" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaPaperPlane />} label="Submit Report" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaUser />} label="Profile" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaSignOutAlt />} label="Logout" activePage={activePage} setActivePage={setActivePage} />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        {renderContent()}
      </main>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function SidebarItem({ icon, label, activePage, setActivePage }) {
  const active = activePage === label;

  return (
    <div
      onClick={() => setActivePage(label)}
      className={`flex items-center gap-3 p-2 rounded cursor-pointer transition ${
        active ? "bg-green-600" : "hover:bg-green-700"
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

/* DASHBOARD HOME */
function ResidentHome() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Resident Dashboard</h2>

      <div className="grid grid-cols-3 gap-6">
        <Card title="Next Collection" value="Tomorrow - 8:00 AM" />
        <Card title="Unread Notifications" value="2" />
        <Card title="Submitted Reports" value="1" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-xl font-bold mt-2">{value}</p>
    </div>
  );
}

/* COLLECTION SCHEDULE */


/* SUBMIT REPORT */


/* PROFILE */
function Profile() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <div className="bg-white p-6 rounded shadow space-y-2">
        <p><strong>Name:</strong> Juan Dela Cruz</p>
        <p><strong>Email:</strong> juan@email.com</p>
        <p><strong>Barangay:</strong> Brgy. 123</p>
      </div>
    </div>
  );
}