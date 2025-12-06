function EmployeeListItem({
  employee,
  isSelected,
  isChecked,
  onSelect,
  onToggleCheck,
}) {
  return (
    <tr
      onClick={() => onSelect(employee.id)}
      className={`border-b hover:bg-gray-50 cursor-pointer transition-colors ${
        isSelected ? "bg-blue-50" : ""
      } ${isChecked ? "ring-2 ring-red-400" : ""}`}
    >
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => {
            e.stopPropagation();
            onToggleCheck(employee.id);
          }}
          onClick={(e) => e.stopPropagation()}
          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
        />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {employee.avatar}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{employee.name}</p>
            <p className="text-sm text-gray-500">{employee.role}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.department}</td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.employeeId}</td>
      <td className="px-4 py-3">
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
      </td>
      <td className="px-4 py-3 text-sm text-gray-700">{employee.ptoRemaining} days</td>
      <td className="px-4 py-3 text-sm text-gray-500">{employee.dateModified}</td>
    </tr>
  );
}

export default EmployeeListItem;

