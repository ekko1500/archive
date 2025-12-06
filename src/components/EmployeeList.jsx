import { useMemo } from "react";
import EmployeeCard from "./EmployeeCard";
import EmployeeListItem from "./EmployeeListItem";
import EmployeeStatistics from "./EmployeeStatistics";
import SearchAndFilter from "./SearchAndFilter";

function EmployeeList({
  employees,
  selectedEmployeeId,
  selectedEmployees,
  viewMode,
  searchQuery,
  departmentFilter,
  statusFilter,
  sortBy,
  onEmployeeSelect,
  onToggleSelection,
  onAddEmployee,
  onDelete,
  onExport,
  onViewModeChange,
  onSearchChange,
  onDepartmentFilterChange,
  onStatusFilterChange,
  onSortChange,
  onSelectAll,
  onDeselectAll,
}) {
  // Get unique departments
  const departments = useMemo(() => {
    return [...new Set(employees.map((e) => e.department))].sort();
  }, [employees]);

  // Filter and sort employees
  const filteredAndSortedEmployees = useMemo(() => {
    let filtered = employees.filter((emp) => {
      const matchesSearch =
        emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        emp.role.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDepartment =
        !departmentFilter || emp.department === departmentFilter;
      const matchesStatus = !statusFilter || emp.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "department":
          return a.department.localeCompare(b.department);
        case "dateModified":
          return new Date(b.dateModified) - new Date(a.dateModified);
        case "ptoRemaining":
          return b.ptoRemaining - a.ptoRemaining;
        default:
          return 0;
      }
    });

    return filtered;
  }, [employees, searchQuery, departmentFilter, statusFilter, sortBy]);

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Employees</h1>

          {/* Statistics */}
          <EmployeeStatistics employees={employees} />

          {/* Search and Filters */}
          <SearchAndFilter
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            departmentFilter={departmentFilter}
            onDepartmentFilterChange={onDepartmentFilterChange}
            statusFilter={statusFilter}
            onStatusFilterChange={onStatusFilterChange}
            sortBy={sortBy}
            onSortChange={onSortChange}
            departments={departments}
          />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={onAddEmployee}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium shadow-sm hover:shadow-md"
            >
              + New Employee
            </button>
            <button
              onClick={onDelete}
              disabled={selectedEmployees.length === 0}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
            >
              Delete ({selectedEmployees.length})
            </button>
            <button
              onClick={onExport}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium shadow-sm hover:shadow-md"
            >
              Export List
            </button>
            <button
              onClick={onViewModeChange}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium shadow-sm hover:shadow-md"
            >
              View: {viewMode === "icons" ? "Icons" : "List"}
            </button>
            {filteredAndSortedEmployees.length > 0 && (
              <>
                <button
                  onClick={() => {
                    const ids = filteredAndSortedEmployees.map((emp) => emp.id);
                    ids.forEach((id) => {
                      if (!selectedEmployees.includes(id)) {
                        onToggleSelection(id);
                      }
                    });
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium shadow-sm hover:shadow-md text-sm"
                >
                  Select All ({filteredAndSortedEmployees.length})
                </button>
                <button
                  onClick={onDeselectAll}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors font-medium shadow-sm hover:shadow-md text-sm"
                >
                  Deselect All
                </button>
              </>
            )}
          </div>

          {/* Employee Count */}
          <div className="mb-4 text-sm text-gray-600">
            Showing {filteredAndSortedEmployees.length} of {employees.length}{" "}
            employees
          </div>

          {/* Employee Grid/List */}
          {filteredAndSortedEmployees.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg">
              <p className="text-gray-500 text-lg">No employees found</p>
              <p className="text-gray-400 text-sm mt-2">
                {searchQuery || departmentFilter || statusFilter
                  ? "Try adjusting your filters"
                  : 'Click "+ New Employee" to add your first employee'}
              </p>
            </div>
          ) : viewMode === "icons" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredAndSortedEmployees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  isSelected={selectedEmployeeId === employee.id}
                  isChecked={selectedEmployees.includes(employee.id)}
                  onSelect={onEmployeeSelect}
                  onToggleCheck={onToggleSelection}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <input
                        type="checkbox"
                        checked={
                          filteredAndSortedEmployees.length > 0 &&
                          filteredAndSortedEmployees.every((emp) =>
                            selectedEmployees.includes(emp.id)
                          )
                        }
                        onChange={(e) => {
                          if (e.target.checked) {
                            const ids = filteredAndSortedEmployees.map((emp) => emp.id);
                            ids.forEach((id) => {
                              if (!selectedEmployees.includes(id)) {
                                onToggleSelection(id);
                              }
                            });
                          } else {
                            const ids = filteredAndSortedEmployees.map((emp) => emp.id);
                            ids.forEach((id) => {
                              if (selectedEmployees.includes(id)) {
                                onToggleSelection(id);
                              }
                            });
                          }
                        }}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      PTO
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Modified
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredAndSortedEmployees.map((employee) => (
                    <EmployeeListItem
                      key={employee.id}
                      employee={employee}
                      isSelected={selectedEmployeeId === employee.id}
                      isChecked={selectedEmployees.includes(employee.id)}
                      onSelect={onEmployeeSelect}
                      onToggleCheck={onToggleSelection}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default EmployeeList;
