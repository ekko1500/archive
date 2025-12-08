import { useState } from "react";
import DialogForm from "../components/DialogForm";

const Pages = () => {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pages, setPages] = useState([
    { name: "Home", status: "Published", views: "1.2K", updated: "2 days ago" },
    { name: "About Us", status: "Published", views: "856", updated: "1 week ago" },
    { name: "Contact", status: "Published", views: "432", updated: "3 days ago" },
    { name: "Services", status: "Draft", views: "0", updated: "5 days ago" },
    { name: "Blog", status: "Published", views: "2.5K", updated: "1 day ago" },
    { name: "Portfolio", status: "Published", views: "1.8K", updated: "4 days ago" },
  ]);

  const handleCreatePage = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target);
    const pageName = formData.get("pageName");
    const pageStatus = formData.get("pageStatus");
    const pageDescription = formData.get("pageDescription");
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Add new page
    const newPage = {
      name: pageName,
      status: pageStatus,
      views: "0",
      updated: "Just now",
    };
    
    setPages([newPage, ...pages]);
    setIsLoading(false);
    setOpen(false);
    
    // Reset form
    e.target.reset();
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Pages</h1>
          <p className="text-gray-600">Manage your website pages and content</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Search pages..."
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
              />
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Filter
              </button>
            </div>
            <button 
              onClick={() => setOpen(true)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              + Create New Page
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pages.map((page, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{page.name}</h3>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      page.status === "Published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {page.status}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>Views:</span>
                    <span className="font-medium">{page.views}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Updated:</span>
                    <span className="font-medium">{page.updated}</span>
                  </div>
                </div>
                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-sm">
                    Edit
                  </button>
                  <button className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 transition-colors text-sm">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dialog Form for Creating New Page */}
        <DialogForm
          open={open}
          onOpenChange={setOpen}
          title="Create New Page"
          description="Fill in the details to create a new page for your website."
          onSubmit={handleCreatePage}
          submitLabel="Create Page"
          isLoading={isLoading}
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="pageName"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., About Us, Contact, Services"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                name="pageStatus"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="pageDescription"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description of the page..."
              />
            </div>
          </div>
        </DialogForm>
      </div>
    </div>
  );
};

export default Pages;

