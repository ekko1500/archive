import { useState } from "react";
import "./index.css";
import Sidebar from "./components/Sidebar";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetails from "./components/EmployeeDetails";
import AddEmployeeModal from "./components/AddEmployeeModal";
import EditEmployeeModal from "./components/EditEmployeeModal";
import DeleteConfirmation from "./components/DeleteConfirmation";
import Toast from "./components/Toast";
import { initialEmployees } from "./data/mockEmployees";

function Dashboard() {
  // State management
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(
    initialEmployees[0]?.id || null
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [viewMode, setViewMode] = useState("icons");
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    department: "",
  });

  // Filter and search state
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // Get selected employee details
  const selectedEmployee =
    employees.find((emp) => emp.id === selectedEmployeeId) || null;

  // Show toast notification
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
  };

  // Handle employee selection
  const handleEmployeeSelect = (id) => {
    setSelectedEmployeeId(id);
  };

  // Handle add new employee
  const handleAddEmployee = () => {
    if (newEmployee.name && newEmployee.role && newEmployee.department) {
      const initials = newEmployee.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();

      const newEmp = {
        id: Math.max(...employees.map((e) => e.id), 0) + 1,
        name: newEmployee.name,
        role: newEmployee.role,
        department: newEmployee.department,
        employeeId: `EMP-${String(employees.length + 1).padStart(3, "0")}`,
        dateModified: new Date().toISOString().split("T")[0],
        ptoRemaining: 20,
        status: "Active",
        avatar: initials,
      };

      setEmployees([...employees, newEmp]);
      setNewEmployee({ name: "", role: "", department: "" });
      setIsAddModalOpen(false);
      setSelectedEmployeeId(newEmp.id);
      showToast(`Employee "${newEmp.name}" added successfully!`, "success");
    }
  };

  // Handle edit employee
  const handleEditEmployee = (id, updatedData) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              ...updatedData,
              dateModified: new Date().toISOString().split("T")[0],
            }
          : emp
      )
    );
    setIsEditModalOpen(false);
    showToast(`Employee updated successfully!`, "success");
  };

  // Handle delete employees
  const handleDelete = () => {
    if (selectedEmployees.length > 0) {
      const deletedNames = employees
        .filter((emp) => selectedEmployees.includes(emp.id))
        .map((emp) => emp.name)
        .join(", ");

      const remainingEmployees = employees.filter(
        (emp) => !selectedEmployees.includes(emp.id)
      );
      setEmployees(remainingEmployees);
      setSelectedEmployees([]);
      setIsDeleteConfirmOpen(false);

      // Update selected employee if it was deleted
      if (selectedEmployees.includes(selectedEmployeeId)) {
        setSelectedEmployeeId(remainingEmployees[0]?.id || null);
      }

      showToast(
        `${selectedEmployees.length} employee(s) deleted: ${deletedNames}`,
        "success"
      );
    }
  };

  // Toggle employee selection
  const toggleEmployeeSelection = (id) => {
    setSelectedEmployees((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  // Select all filtered employees (handled in EmployeeList component)
  const handleSelectAll = () => {
    // This is handled directly in EmployeeList
  };

  // Deselect all
  const handleDeselectAll = () => {
    setSelectedEmployees([]);
  };

  // Export list
  const handleExport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Name,Role,Department,Employee ID,Status,PTO Remaining,Date Modified\n" +
      employees
        .map(
          (emp) =>
            `${emp.name},${emp.role},${emp.department},${emp.employeeId},${emp.status},${emp.ptoRemaining},${emp.dateModified}`
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `employees_list_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Employee list exported successfully!", "success");
  };

  // Handle modal close
  const handleCloseAddModal = () => {
    setIsAddModalOpen(false);
    setNewEmployee({ name: "", role: "", department: "" });
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
  };

  // Handle delete confirmation
  const handleDeleteClick = () => {
    if (selectedEmployees.length > 0) {
      setIsDeleteConfirmOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <EmployeeList
        employees={employees}
        selectedEmployeeId={selectedEmployeeId}
        selectedEmployees={selectedEmployees}
        viewMode={viewMode}
        searchQuery={searchQuery}
        departmentFilter={departmentFilter}
        statusFilter={statusFilter}
        sortBy={sortBy}
        onEmployeeSelect={handleEmployeeSelect}
        onToggleSelection={toggleEmployeeSelection}
        onAddEmployee={() => setIsAddModalOpen(true)}
        onDelete={handleDeleteClick}
        onExport={handleExport}
        onViewModeChange={() =>
          setViewMode(viewMode === "icons" ? "list" : "icons")
        }
        onSearchChange={setSearchQuery}
        onDepartmentFilterChange={setDepartmentFilter}
        onStatusFilterChange={setStatusFilter}
        onSortChange={setSortBy}
        onSelectAll={handleSelectAll}
        onDeselectAll={handleDeselectAll}
      />

      <EmployeeDetails
        employee={selectedEmployee}
        onEdit={() => setIsEditModalOpen(true)}
      />

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={handleCloseAddModal}
        onAdd={handleAddEmployee}
        formData={newEmployee}
        onFormChange={setNewEmployee}
      />

      <EditEmployeeModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        onSave={handleEditEmployee}
        employee={selectedEmployee}
      />

      <DeleteConfirmation
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={handleDelete}
        count={selectedEmployees.length}
      />

      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
    </div>
  );
}

export default App;
