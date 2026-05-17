import React, { useState } from "react";
import {
  FaHome,
  FaRoute,
  FaCalendarAlt,
  FaCamera,
  FaBell,
  FaUser,
  FaTruck,
  FaSignOutAlt,
  FaCheckCircle
} from "react-icons/fa";
import CollectorDash from "../collector/CollectorDash";
import MyRoutes from "../collector/MyRoutes";
import TodaysSchedule from "../collector/TodaysSchedule";
import SubmitProof from "../collector/SubmitProof";
import CollectorNotifications from "../collector/CollectorNotification";
import CollectorProfile from "../collector/CollectorProfile";

export default function CollectorDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return <CollectorDash />;
      case "My Routes":
        return <MyRoutes/>;
      case "Today's Schedule":
        return <TodaysSchedule/>;
      case "Submit Proof":
        return <SubmitProof />;
      case "Notifications":
        return <CollectorNotifications />;
      case "Profile":
        return <CollectorProfile />;
      default:
        return <CollectorHome />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-blue-900 text-white flex flex-col">
        <div className="p-4 bg-blue-700 flex items-center gap-3">
          <FaTruck size={26} />
          <h1 className="font-bold text-sm">Waste Track - Collector</h1>
        </div>

        <nav className="flex-1 p-4 space-y-3 text-sm">
          <SidebarItem icon={<FaHome />} label="Dashboard" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaRoute />} label="My Routes" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaCalendarAlt />} label="Today's Schedule" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaCamera />} label="Submit Proof" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaBell />} label="Notifications" activePage={activePage} setActivePage={setActivePage} />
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
        active ? "bg-blue-600" : "hover:bg-blue-800"
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}

/* DASHBOARD HOME */
function CollectorHome() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Collector Dashboard</h2>

      <div className="grid grid-cols-3 gap-6">
        <Card title="Today's Assigned Routes" value="3" />
        <Card title="Completed Today" value="1" />
        <Card title="Pending Collections" value="2" />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

/* MY ROUTES */

function RouteItem({ brgy, time, status }) {
  return (
    <div className="border p-4 rounded flex justify-between items-center">
      <div>
        <p className="font-semibold">{brgy}</p>
        <p className="text-sm text-gray-500">{time}</p>
      </div>

      <span
        className={`px-3 py-1 rounded text-white text-sm ${
          status === "Completed"
            ? "bg-green-600"
            : "bg-yellow-500"
        }`}
      >
        {status}
      </span>
    </div>
  );
}

/* PROFILE */
