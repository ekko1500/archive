import { useState } from "react";
import DialogForm from "../components/DialogForm";

const Reports = () => {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [reports, setReports] = useState([
    { name: "Monthly Sales Report", type: "Sales", date: "2024-01-25", status: "Completed", views: 45 },
    { name: "User Activity Analysis", type: "Analytics", date: "2024-01-24", status: "Completed", views: 32 },
    { name: "Campaign Performance", type: "Marketing", date: "2024-01-23", status: "Completed", views: 28 },
    { name: "Financial Summary Q4", type: "Finance", date: "2024-01-22", status: "Draft", views: 5 },
    { name: "Website Traffic Report", type: "Analytics", date: "2024-01-21", status: "Completed", views: 67 },
  ]);

  const handleCreateReport = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target);
    const reportName = formData.get("reportName");
    const reportType = formData.get("reportType");
    const reportStatus = formData.get("reportStatus");
    const dateRange = formData.get("dateRange");
    const description = formData.get("description");
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Add new report
    const newReport = {
      name: reportName,
      type: reportType,
      date: dateRange || new Date().toISOString().split("T")[0],
      status: reportStatus,
      views: 0,
    };
    
    setReports([newReport, ...reports]);
    setIsLoading(false);
    setOpen(false);
    
    // Reset form
    e.target.reset();
  };

  // Calculate statistics
  const totalReports = reports.length;
  const thisMonthReports = reports.filter(r => {
    const reportDate = new Date(r.date);
    const now = new Date();
    return reportDate.getMonth() === now.getMonth() && reportDate.getFullYear() === now.getFullYear();
  }).length;
  const scheduledReports = reports.filter(r => r.status === "Scheduled").length;
  const totalViews = reports.reduce((sum, r) => sum + r.views, 0);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Reports</h1>
          <p className="text-gray-600">View and analyze your data reports</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Total Reports</h3>
              <span className="text-2xl">📊</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{totalReports}</p>
            <p className="text-sm text-gray-600 mt-2">All time</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">This Month</h3>
              <span className="text-2xl">📈</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{thisMonthReports}</p>
            <p className="text-sm text-green-600 mt-2">+2 from last month</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Scheduled</h3>
              <span className="text-2xl">⏰</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{scheduledReports}</p>
            <p className="text-sm text-gray-600 mt-2">Auto-generated</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Views</h3>
              <span className="text-2xl">👁️</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{totalViews >= 1000 ? `${(totalViews / 1000).toFixed(1)}K` : totalViews}</p>
            <p className="text-sm text-green-600 mt-2">+15% this week</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Reports</h2>
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Export
              </button>
              <button 
                onClick={() => setOpen(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                + Create Report
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {reports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📄</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{report.name}</h3>
                    <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                      <span>{report.type}</span>
                      <span>•</span>
                      <span>{report.date}</span>
                      <span>•</span>
                      <span>{report.views} views</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      report.status === "Completed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {report.status}
                  </span>
                  <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    View
                  </button>
                  <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Categories</h3>
            <div className="space-y-3">
              {["Sales", "Analytics", "Marketing", "Finance", "Operations"].map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">{category}</span>
                  <span className="text-sm text-gray-600">{Math.floor(Math.random() * 10) + 1} reports</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                📊 Generate Sales Report
              </button>
              <button className="w-full text-left p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                📈 View Analytics Dashboard
              </button>
              <button className="w-full text-left p-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors">
                📧 Schedule Email Reports
              </button>
              <button className="w-full text-left p-3 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors">
                ⚙️ Configure Auto-Reports
              </button>
            </div>
          </div>
        </div>

        {/* Dialog Form for Creating New Report */}
        <DialogForm
          open={open}
          onOpenChange={setOpen}
          title="Create New Report"
          description="Fill in the details to generate a new report."
          onSubmit={handleCreateReport}
          submitLabel="Create Report"
          isLoading={isLoading}
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="reportName"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Monthly Sales Report, User Activity Analysis"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Report Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="reportType"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Sales">Sales</option>
                  <option value="Analytics">Analytics</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Finance">Finance</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="reportStatus"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Draft">Draft</option>
                  <option value="Completed">Completed</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <input
                type="date"
                name="dateRange"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description of the report purpose and scope..."
              />
            </div>
          </div>
        </DialogForm>
      </div>
    </div>
  );
};

export default Reports;

