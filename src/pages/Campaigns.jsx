import { useState } from "react";
import DialogForm from "../components/DialogForm";

const Campaigns = () => {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([
    { name: "Summer Sale 2024", status: "Active", reach: "12.5K", engagement: "4.2%", date: "2024-01-15" },
    { name: "New Product Launch", status: "Active", reach: "8.3K", engagement: "5.1%", date: "2024-01-20" },
    { name: "Holiday Special", status: "Completed", reach: "24.1K", engagement: "6.8%", date: "2023-12-20" },
    { name: "Brand Awareness", status: "Active", reach: "15.7K", engagement: "3.9%", date: "2024-01-10" },
    { name: "Customer Retention", status: "Paused", reach: "5.2K", engagement: "2.5%", date: "2024-01-05" },
  ]);

  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target);
    const campaignName = formData.get("campaignName");
    const campaignStatus = formData.get("campaignStatus");
    const startDate = formData.get("startDate");
    const targetAudience = formData.get("targetAudience");
    const budget = formData.get("budget");
    const description = formData.get("description");
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Add new campaign
    const newCampaign = {
      name: campaignName,
      status: campaignStatus,
      reach: "0",
      engagement: "0%",
      date: startDate || new Date().toISOString().split("T")[0],
    };
    
    setCampaigns([newCampaign, ...campaigns]);
    setIsLoading(false);
    setOpen(false);
    
    // Reset form
    e.target.reset();
  };

  // Calculate statistics
  const activeCampaigns = campaigns.filter(c => c.status === "Active").length;
  const totalReach = campaigns.reduce((sum, c) => {
    const reach = parseFloat(c.reach.replace("K", "")) || 0;
    return sum + reach;
  }, 0);
  const avgEngagement = campaigns.length > 0
    ? (campaigns.reduce((sum, c) => {
        const engagement = parseFloat(c.engagement.replace("%", "")) || 0;
        return sum + engagement;
      }, 0) / campaigns.length).toFixed(1)
    : "0";

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Campaigns</h1>
          <p className="text-gray-600">Create and manage your marketing campaigns</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Active Campaigns</h3>
              <span className="text-2xl">📢</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{activeCampaigns}</p>
            <p className="text-sm text-green-600 mt-2">+3 from last month</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Total Reach</h3>
              <span className="text-2xl">👥</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{totalReach.toFixed(1)}K</p>
            <p className="text-sm text-green-600 mt-2">+12% from last month</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Avg. Engagement</h3>
              <span className="text-2xl">📈</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{avgEngagement}%</p>
            <p className="text-sm text-green-600 mt-2">+0.5% from last month</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Campaigns</h2>
            <button 
              onClick={() => setOpen(true)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              + Create Campaign
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Campaign Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Reach</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Engagement</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Start Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-800 font-medium">{campaign.name}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          campaign.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : campaign.status === "Completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {campaign.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{campaign.reach}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{campaign.engagement}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{campaign.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                        <button className="text-gray-600 hover:text-gray-800 text-sm">View</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dialog Form for Creating New Campaign */}
        <DialogForm
          open={open}
          onOpenChange={setOpen}
          title="Create New Campaign"
          description="Fill in the details to create a new marketing campaign."
          onSubmit={handleCreateCampaign}
          submitLabel="Create Campaign"
          isLoading={isLoading}
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Campaign Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="campaignName"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Summer Sale 2024, Product Launch"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="campaignStatus"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Paused">Paused</option>
                  <option value="Draft">Draft</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="startDate"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience
                </label>
                <input
                  type="text"
                  name="targetAudience"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Age 25-45, Tech Enthusiasts"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget ($)
                </label>
                <input
                  type="number"
                  name="budget"
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 5000.00"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description of the campaign goals and strategy..."
              />
            </div>
          </div>
        </DialogForm>
      </div>
    </div>
  );
};

export default Campaigns;

