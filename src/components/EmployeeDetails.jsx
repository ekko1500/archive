function EmployeeDetails({ employee, onEdit }) {
  if (!employee) {
    return (
      <aside className="w-80 bg-white border-l border-gray-200 h-screen overflow-y-auto">
        <div className="p-6">
          <p className="text-gray-500">Select an employee to view details</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-white border-l border-gray-200 h-screen overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {employee.name} Details
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Employee ID
            </label>
            <p className="text-sm text-gray-900 mt-1">{employee.employeeId}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Department
            </label>
            <p className="text-sm text-gray-900 mt-1">{employee.department}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Date Modified
            </label>
            <p className="text-sm text-gray-900 mt-1">{employee.dateModified}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              PTO Balance
            </label>
            <p className="text-sm text-gray-900 mt-1">
              {employee.ptoRemaining} days remaining
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Status
            </label>
            <p className="text-sm text-gray-900 mt-1">
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  employee.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : employee.status === "On Leave"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {employee.status}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          <button
            onClick={onEdit}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium shadow-sm hover:shadow-md"
          >
            Edit Employee
          </button>
          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow-md">
            View Full Profile
          </button>
          <button className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium shadow-sm hover:shadow-md">
            Send Message
          </button>
        </div>
      </div>
    </aside>
  );
}

export default EmployeeDetails;

