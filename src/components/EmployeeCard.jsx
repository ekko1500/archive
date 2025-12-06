function EmployeeCard({
  employee,
  isSelected,
  isChecked,
  onSelect,
  onToggleCheck,
}) {
  return (
    <div
      onClick={() => onSelect(employee.id)}
      className={`bg-white rounded-lg shadow-md p-4 cursor-pointer transition-all hover:shadow-lg border-2 ${
        isSelected ? "border-blue-500" : "border-transparent"
      } ${isChecked ? "ring-2 ring-red-400" : ""}`}
    >
      <div className="flex items-center space-x-3 mb-3">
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
        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
          {employee.avatar}
        </div>
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{employee.name}</h3>
      <p className="text-sm text-gray-600">{employee.role}</p>
    </div>
  );
}

export default EmployeeCard;

