import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex min-h-screen bg-gray-950 text-gray-100">
      
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 z-50">
        <span className="text-xl font-bold text-cyan-400">Admin</span>
        
        {/* Simple Hamburger Button */}
        <button 
          onClick={toggleSidebar} 
          className="relative w-10 h-10 text-gray-300 focus:outline-none"
        >
          <div className="absolute left-1/2 top-1/2 w-6 transform -translate-x-1/2 -translate-y-1/2">
            <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isOpen ? 'rotate-45' : '-translate-y-2'}`}></span>
            <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isOpen ? '-rotate-45' : 'translate-y-2'}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-800 transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-6 text-xl font-bold text-cyan-400">
          Admin Panel
        </div>

        <nav className="flex flex-col gap-1 px-2 mt-4">
          <SidebarLink to="/admin" onClick={() => setIsOpen(false)}>
            Dashboard
          </SidebarLink>
          <SidebarLink to="/admin/add-student" onClick={() => setIsOpen(false)}>
            Add Student
          </SidebarLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 mt-16 lg:mt-0">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>

    </div>
  );
}

function SidebarLink({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      end
      className={({ isActive }) =>
        `px-4 py-3 rounded-md text-sm font-medium transition flex items-center
        ${
          isActive
            ? "bg-cyan-500/10 text-cyan-400 border-r-2 border-cyan-400"
            : "text-gray-400 hover:bg-gray-800 hover:text-white"
        }`
      }
    >
      {/* Decorative dot instead of icon */}
      <span className={`w-1.5 h-1.5 rounded-full mr-3 ${to === window.location.pathname ? 'bg-cyan-400' : 'bg-gray-600'}`}></span>
      {children}
    </NavLink>
  );
}