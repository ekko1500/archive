import { useState } from "react";
import Pages from "./Pages";
import Campaigns from "./Campaigns";
import Files from "./Files";
import Reports from "./Reports";
import Security from "./Security";
import Setting from "./Setting";

/**
 * Main Layout Component with Sidebar Navigation
 */
const TailwindFileManagerUI = () => {
  const [activeMenuItem, setActiveMenuItem] = useState("Files");

  // Render the appropriate page component based on active menu item
  const renderPageContent = () => {
    switch (activeMenuItem) {
      case "Pages":
        return <Pages />;
      case "Campaigns":
        return <Campaigns />;
      case "Files":
        return <Files />;
      case "Reports":
        return <Reports />;
      case "Security":
        return <Security />;
      case "Settings":
        return <Setting />;
      default:
        return <Files />;
    }
  };

  return (
    <div className="h-screen bg-gray-100 font-sans overflow-hidden">
      {/* Left Sidebar - Navigation - Fixed */}
      <div className="fixed left-0 top-0 w-56 h-screen bg-gray-800 text-white flex flex-col shadow-xl z-20 overflow-y-auto">
        <div className="p-4 flex items-center border-b border-gray-700 font-semibold text-lg">
          <span className="text-2xl mr-2">👤</span>
          Mysite name
        </div>
        <div className="p-4 border-b border-gray-700 text-sm font-medium">
          Michael Simms
        </div>
        <nav className="flex-grow">
          <ul className="space-y-1">
            {[
              "Pages",
              "Campaigns",
              "Files",
              "Reports",
              "Security",
              "Settings",
            ].map((item) => (
              <li
                key={item}
                onClick={() => {
                  setActiveMenuItem(item);
                }}
                className={`p-3 cursor-pointer transition-colors ${
                  item === activeMenuItem
                    ? "bg-gray-700 border-l-4 border-blue-500 font-bold"
                    : "hover:bg-gray-700"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="ml-56 flex flex-col h-screen">
        {/* Header/Title Bar */}
        <header className="p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-gray-800">
            {activeMenuItem === "Files" ? "ModalAdmin Title" : activeMenuItem}
          </h2>
        </header>

        {/* Page Content */}
        <div className="flex-grow overflow-y-auto">{renderPageContent()}</div>
      </div>
    </div>
  );
};

export default TailwindFileManagerUI;
