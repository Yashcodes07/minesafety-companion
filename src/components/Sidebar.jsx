import React from "react";
import { Home, BarChart2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-screen w-70 bg-gray-900 text-white flex flex-col">
      <h2 className="text-xl font-bold p-4 border-b border-gray-700">Minesafety-companion</h2>
      <nav className="flex-1">
        <ul className="p-2 space-y-2">
          <li className="flex items-center gap-2 p-2 hover:bg-gray-700 cursor-pointer">
            <Home size={18}/> <Link to="/">Dashboard</Link>
          </li>
          <li className="flex items-center gap-2 p-2 hover:bg-gray-700 cursor-pointer">
            <BarChart2 size={18}/> <Link to="/reports">Reports</Link>
          </li>
          <li className="flex items-center gap-2 p-2 hover:bg-gray-700 cursor-pointer">
            <AlertTriangle size={18}/> Hazards
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
