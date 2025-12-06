import React, { useState } from "react";

// --- Dummy Data ---
const DUMMY_FOLDERS = [
  { id: 1, name: "Folder A", isSelected: true },
  { id: 2, name: "Folder B", isSelected: false },
  { id: 3, name: "Folder C", isSelected: false },
  { id: 4, name: "Folder D", isSelected: false },
  { id: 5, name: "Folder E", isSelected: false },
  { id: 6, name: "Folder F", isSelected: false },
  { id: 7, name: "Folder G", isSelected: false },
  { id: 8, name: "Folder H", isSelected: false },
];

const DUMMY_FILES = [
  { id: 101, name: "Image 1", type: "image" },
  { id: 102, name: "Image 2", type: "image" },
  { id: 103, name: "File 3", type: "file" },
  { id: 104, name: "File 4", type: "file" },
  { id: 105, name: "Image 5", type: "image" },
  { id: 106, name: "Image 6", type: "image" },
  { id: 107, name: "File 7", type: "file" },
  { id: 108, name: "File 8", type: "file" },
];

// --- Icons (using simple SVG-like placeholders for the example) ---
const GridIcon = ({ isActive }) => (
  <svg
    className={`w-5 h-5 cursor-pointer ${
      isActive ? "text-blue-500" : "text-gray-400"
    }`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const ListIcon = ({ isActive }) => (
  <svg
    className={`w-5 h-5 cursor-pointer ${
      isActive ? "text-blue-500" : "text-gray-400"
    }`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <rect
      x="3"
      y="3"
      width="7"
      height="7"
      stroke="currentColor"
      strokeWidth="2"
    />
    <rect
      x="14"
      y="3"
      width="7"
      height="7"
      stroke="currentColor"
      strokeWidth="2"
    />
    <rect
      x="3"
      y="14"
      width="7"
      height="7"
      stroke="currentColor"
      strokeWidth="2"
    />
    <rect
      x="14"
      y="14"
      width="7"
      height="7"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

/**
 * A File Manager/Archive UI built with Tailwind CSS.
 */
const TailwindFileManagerUI = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCount] = useState(2);

  const renderFolderItem = (folder) => (
    <div
      key={folder.id}
      className="bg-white p-4 flex justify-between items-center border border-gray-300 rounded-lg shadow-sm h-16"
    >
      <div className="flex items-center">
        {/* Folder Icon Placeholder */}
        <span className="text-xl mr-3 text-blue-400">📁</span>
        <label htmlFor={`folder-${folder.id}`} className="text-sm font-medium">
          {folder.name}
        </label>
      </div>
      <input
        type="checkbox"
        id={`folder-${folder.id}`}
        checked={folder.isSelected}
        readOnly
        className="form-checkbox h-5 w-5 text-blue-600 rounded"
      />
    </div>
  );

  const renderFileItem = (file) => (
    <div
      key={file.id}
      className="bg-white border border-gray-300 rounded-lg shadow-sm p-3 flex flex-col"
    >
      <div className="h-28 bg-gray-100 border border-dashed border-gray-400 flex items-center justify-center mb-2">
        <div className="text-gray-500 text-sm">File preview</div>
      </div>
      <div className="flex justify-between items-center pt-1">
        <div className="text-sm text-gray-700">
          {file.type === "image" ? "Image" : "File"}
        </div>
        <input
          type="checkbox"
          className="form-checkbox h-5 w-5 text-blue-600 rounded"
        />
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Left Sidebar - Navigation */}
      <div className="w-56 bg-gray-800 text-white flex flex-col shadow-xl">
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
                className={`p-3 cursor-pointer transition-colors ${
                  item === "Files"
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
      <div className="flex-grow flex flex-col">
        {/* Header/Title Bar */}
        <header className="p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-gray-800">
            ModalAdmin Title
          </h2>
        </header>

        {/* Toolbar - Upload/View Switches */}
        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-200">
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <span className="text-lg">⬆️</span>
              <span>Upload</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <span className="text-lg">➕</span>
              <span>Add folder</span>
            </button>
          </div>

          <div className="flex items-center space-x-4">
            {/* View Mode Icons */}
            <div className="flex space-x-2">
              {/*  */}
              <span onClick={() => setViewMode("list")}>
                <ListIcon isActive={viewMode === "list"} />
              </span>
              {/*  */}
              <span onClick={() => setViewMode("grid")}>
                <GridIcon isActive={viewMode === "grid"} />
              </span>
            </div>

            <div className="text-center cursor-pointer text-blue-500">
              <span className="text-xl block">⬆️</span>
              <div className="text-xs">Archive view</div>
            </div>
          </div>
        </div>

        {/* File/Folder Grid Display */}
        <div className="p-5 flex-grow overflow-y-auto">
          {/* Folders */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 mb-6">
            {DUMMY_FOLDERS.map(renderFolderItem)}
          </div>

          <hr className="my-6 border-gray-300" />

          {/* Files */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {DUMMY_FILES.map(renderFileItem)}
          </div>
        </div>

        {/* Footer/Action Bar */}
        <footer className="h-12 bg-white border-t border-gray-200 flex items-center justify-between px-5 text-sm text-gray-600 sticky bottom-0">
          <div className="flex items-center space-x-3">
            <div className="px-2 py-0.5 bg-blue-500 text-white rounded-full font-bold text-xs">
              {selectedCount}
            </div>
            <div className="flex space-x-3 text-blue-500 font-medium">
              <span className="cursor-pointer">Edit</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer">Delete</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer">...</span>
            </div>
          </div>

          <div className="flex space-x-3 text-blue-500 font-medium">
            <span className="cursor-pointer hover:underline">Select all</span>
            <span className="text-gray-300">|</span>
            <span className="cursor-pointer hover:underline">Deselect all</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default TailwindFileManagerUI;
