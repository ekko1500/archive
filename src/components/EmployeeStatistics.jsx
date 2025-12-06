function EmployeeStatistics({ employees }) {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === "Active").length;
  const departments = [...new Set(employees.map((e) => e.department))].length;
  const totalPTO = employees.reduce((sum, e) => sum + e.ptoRemaining, 0);
  const avgPTO = totalEmployees > 0 ? Math.round(totalPTO / totalEmployees) : 0;

  const stats = [
    { label: "Total Employees", value: totalEmployees, color: "blue" },
    { label: "Active", value: activeEmployees, color: "green" },
    { label: "Departments", value: departments, color: "purple" },
    { label: "Avg PTO Days", value: avgPTO, color: "orange" },
  ];

  const colorClasses = {
    blue: "bg-blue-100 text-blue-800 border-blue-200",
    green: "bg-green-100 text-green-800 border-green-200",
    purple: "bg-purple-100 text-purple-800 border-purple-200",
    orange: "bg-orange-100 text-orange-800 border-orange-200",
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`p-4 rounded-lg border-2 ${colorClasses[stat.color]}`}
        >
          <p className="text-sm font-medium mb-1">{stat.label}</p>
          <p className="text-2xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

export default EmployeeStatistics;

