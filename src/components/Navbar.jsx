import { NavLink, useNavigate } from "react-router-dom";
import { LuTicket } from "react-icons/lu";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-blue-600 font-extrabold text-xl hover:opacity-80 transition-opacity">
          <LuTicket className="text-2xl" />
          TicketGen
        </button>

        <div className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`
            }>
            Home
          </NavLink>
          <NavLink
            to="/form"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`
            }>
            Create Ticket
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
