function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          QUICK ACCESS
        </h2>
        <nav className="space-y-1">
          <a
            href="#"
            className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            Home
          </a>
          <a
            href="#"
            className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            Reports & Audits
          </a>

          <div className="mt-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
              HR MODULES
            </h3>
            <a
              href="#"
              className="block px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md"
            >
              Employees
            </a>
            <a
              href="#"
              className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Recruitment
            </a>
            <a
              href="#"
              className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Time & Attendance
            </a>
            <a
              href="#"
              className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Performance Reviews
            </a>
          </div>

          <div className="mt-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
              OTHER
            </h3>
            <a
              href="#"
              className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Archive/Trash
            </a>
          </div>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;

