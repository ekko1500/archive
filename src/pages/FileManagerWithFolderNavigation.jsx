import React, { useState } from "react";

// --- Dummy Data for Folder A Contents ---
const FOLDER_A_CONTENTS = {
  id: 1,
  name: "Folder A",
  description:
    "Main project folder containing important project files and documents",
  itemCount: 12,
  modified: "2024-01-15",
  contents: {
    subfolders: [
      {
        id: 11,
        name: "Design Assets",
        itemCount: 8,
        modified: "2024-01-14",
        description: "UI/UX design files",
      },
      {
        id: 12,
        name: "Documentation",
        itemCount: 15,
        modified: "2024-01-13",
        description: "Project documentation",
      },
      {
        id: 13,
        name: "Source Code",
        itemCount: 23,
        modified: "2024-01-12",
        description: "Project source files",
      },
      {
        id: 14,
        name: "Assets",
        itemCount: 12,
        modified: "2024-01-11",
        description: "Media assets",
      },
    ],
    files: [
      {
        id: 201,
        name: "Project Proposal.pdf",
        type: "file",
        size: "2.1 MB",
        modified: "2024-01-15",
        description: "Initial project proposal document",
        fileType: "PDF",
        pages: 25,
        url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      },
      {
        id: 202,
        name: "Wireframes.png",
        type: "image",
        size: "3.4 MB",
        modified: "2024-01-14",
        description: "Application wireframes",
        dimensions: "3840x2160",
        format: "PNG",
        url: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        id: 203,
        name: "Budget.xlsx",
        type: "file",
        size: "1.2 MB",
        modified: "2024-01-13",
        description: "Project budget spreadsheet",
        fileType: "Excel",
        sheets: 5,
        url: "https://file-examples.com/wp-content/storage/2017/02/file_example_XLS_10.xls",
      },
      {
        id: 204,
        name: "Team Photo.jpg",
        type: "image",
        size: "4.2 MB",
        modified: "2024-01-12",
        description: "Team collaboration photo",
        dimensions: "5184x3456",
        format: "JPEG",
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        id: 205,
        name: "Technical Specs.doc",
        type: "file",
        size: "890 KB",
        modified: "2024-01-11",
        description: "Technical specifications document",
        fileType: "Word",
        pages: 42,
        url: "https://file-examples.com/wp-content/storage/2017/02/file-sample_100kB.doc",
      },
      {
        id: 206,
        name: "Architecture Diagram.png",
        type: "image",
        size: "2.8 MB",
        modified: "2024-01-10",
        description: "System architecture diagram",
        dimensions: "2560x1440",
        format: "PNG",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
      {
        id: 207,
        name: "Meeting Minutes.pptx",
        type: "file",
        size: "1.5 MB",
        modified: "2024-01-09",
        description: "Weekly meeting presentations",
        fileType: "PowerPoint",
        slides: 18,
        url: "https://file-examples.com/wp-content/storage/2017/02/file-sample_1MB.ppt",
      },
      {
        id: 208,
        name: "Mockup Screenshot.jpg",
        type: "image",
        size: "3.7 MB",
        modified: "2024-01-08",
        description: "Application mockup screenshots",
        dimensions: "3840x2160",
        format: "JPEG",
        url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
};

// --- Icons ---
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

const BackIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

// Detail Preview Panel Component
const DetailPreviewPanel = ({ selectedDetail, onClose }) => {
  if (!selectedDetail) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-6 flex flex-col items-center justify-center text-gray-500">
        <div className="text-5xl mb-4">📄</div>
        <p className="text-lg font-medium mb-2">No item selected</p>
        <p className="text-sm text-center">
          Select a folder or file to view its details here.
        </p>
      </div>
    );
  }

  const { type, data } = selectedDetail;
  const isFolder = type === "folder";

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Panel Header */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Item Details</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>
      </div>

      {/* Preview Content */}
      <div className="flex-grow overflow-y-auto p-6">
        {/* Preview Icon/Image */}
        <div className="flex justify-center mb-6">
          <div
            className={`w-full max-w-48 h-48 flex items-center justify-center rounded-lg overflow-hidden ${
              isFolder
                ? "bg-blue-50"
                : data.type === "image"
                ? "bg-gray-100"
                : "bg-gray-100"
            }`}
          >
            {isFolder ? (
              <span className="text-5xl">📁</span>
            ) : data.type === "image" && data.url ? (
              <img
                src={data.url}
                alt={data.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML =
                    '<span class="text-5xl">🖼️</span>';
                }}
              />
            ) : (
              <span className="text-5xl">📄</span>
            )}
          </div>
        </div>

        {/* Item Name */}
        <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">
          {data.name}
        </h2>

        {/* Item Type Badge */}
        <div className="mb-6">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              isFolder
                ? "bg-blue-100 text-blue-800"
                : data.type === "image"
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {isFolder ? "Folder" : data.type === "image" ? "Image" : "Document"}
          </span>
        </div>

        {/* Details Grid */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </label>
            <p className="text-sm text-gray-700 mt-1">{data.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Size
              </label>
              <p className="text-sm text-gray-700 mt-1">
                {isFolder ? `${data.itemCount} items` : data.size}
              </p>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Modified
              </label>
              <p className="text-sm text-gray-700 mt-1">{data.modified}</p>
            </div>
          </div>

          {/* Additional Info based on type */}
          {!isFolder && data.type === "image" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dimensions
                </label>
                <p className="text-sm text-gray-700 mt-1">{data.dimensions}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Format
                </label>
                <p className="text-sm text-gray-700 mt-1">{data.format}</p>
              </div>
            </div>
          )}

          {!isFolder && data.type === "file" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  File Type
                </label>
                <p className="text-sm text-gray-700 mt-1">{data.fileType}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {data.fileType === "PDF" || data.fileType === "Word"
                    ? "Pages"
                    : data.fileType === "Excel"
                    ? "Sheets"
                    : "Slides"}
                </label>
                <p className="text-sm text-gray-700 mt-1">
                  {data.pages || data.sheets || data.slides}
                </p>
              </div>
            </div>
          )}

          {/* URL Display */}
          {!isFolder && data.url && (
            <div>
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                URL
              </label>
              <p className="text-sm text-gray-700 mt-1 truncate">{data.url}</p>
              <div className="flex space-x-2 mt-2">
                <button
                  onClick={() => window.open(data.url, "_blank")}
                  className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                >
                  Open in new tab
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(data.url)}
                  className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                >
                  Copy URL
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button className="w-full py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
          {isFolder ? "Open Folder" : "Open"}
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button className="py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Download
          </button>
          <button className="py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Folder View Component showing contents of Folder A
 */
const FolderView = ({ folder, onBack }) => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [showPreviewPanel, setShowPreviewPanel] = useState(true);

  const selectedCount = selectedItems.size;

  const handleItemClick = (item, type) => {
    setSelectedDetail({ type, data: item });
    setShowPreviewPanel(true);
  };

  const handleCheckboxChange = (id) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
  };

  const handleSelectAll = () => {
    const allIds = [
      ...folder.contents.subfolders.map((f) => f.id),
      ...folder.contents.files.map((f) => f.id),
    ];
    setSelectedItems(new Set(allIds));
  };

  const handleDeselectAll = () => {
    setSelectedItems(new Set());
  };

  const renderSubfolderItem = (subfolder) => {
    const isSelected = selectedItems.has(subfolder.id);
    const isDetailSelected =
      selectedDetail?.type === "folder" &&
      selectedDetail?.data?.id === subfolder.id;

    return (
      <div
        key={subfolder.id}
        onClick={() => handleItemClick(subfolder, "folder")}
        className={`bg-white p-4 flex justify-between items-center border rounded-lg shadow-sm h-16 cursor-pointer transition-all ${
          isDetailSelected
            ? "border-blue-500 border-2 bg-blue-50"
            : "border-gray-300 hover:border-blue-300"
        }`}
      >
        <div className="flex items-center flex-grow">
          <span className="text-xl mr-3 text-blue-400">📁</span>
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{subfolder.name}</div>
            <div className="text-xs text-gray-500">
              {subfolder.itemCount} items
            </div>
          </div>
        </div>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => {
            e.stopPropagation();
            handleCheckboxChange(subfolder.id);
          }}
          onClick={(e) => e.stopPropagation()}
          className="form-checkbox h-5 w-5 text-blue-600 rounded"
        />
      </div>
    );
  };

  const renderFileItem = (file) => {
    const isSelected = selectedItems.has(file.id);
    const isDetailSelected =
      selectedDetail?.type === "file" && selectedDetail?.data?.id === file.id;

    return (
      <div
        key={file.id}
        onClick={() => handleItemClick(file, "file")}
        className={`bg-white border rounded-lg shadow-sm p-3 flex flex-col cursor-pointer transition-all ${
          isDetailSelected
            ? "border-blue-500 border-2 bg-blue-50"
            : "border-gray-300 hover:border-blue-300"
        }`}
      >
        <div className="h-28 bg-gray-100 border border-dashed border-gray-400 flex items-center justify-center mb-2 overflow-hidden">
          {file.type === "image" && file.url ? (
            <img
              src={file.url}
              alt={file.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.innerHTML =
                  '<div class="text-gray-500 text-sm">🖼️ Image</div>';
              }}
            />
          ) : (
            <div className="text-gray-500 text-sm">
              {file.type === "image" ? "🖼️ Image" : "📄 File"}
            </div>
          )}
        </div>
        <div className="flex justify-between items-center pt-1">
          <div className="text-sm text-gray-700 truncate">{file.name}</div>
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => {
              e.stopPropagation();
              handleCheckboxChange(file.id);
            }}
            onClick={(e) => e.stopPropagation()}
            className="form-checkbox h-5 w-5 text-blue-600 rounded flex-shrink-0"
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">{file.size}</div>
      </div>
    );
  };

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
        {/* Header with Breadcrumb */}
        <header className="p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mr-4"
            >
              <BackIcon />
              <span>Back</span>
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">/</span>
              <h2 className="text-xl font-semibold text-gray-800">
                {folder.name}
              </h2>
              <span className="text-gray-400 text-sm">
                ({folder.itemCount} items)
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2 ml-12">
            {folder.description}
          </p>
        </header>

        {/* Toolbar */}
        <div className="flex justify-between items-center p-4 bg-white border-b border-gray-200">
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <span className="text-lg">⬆️</span>
              <span>Upload</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <span className="text-lg">➕</span>
              <span>New folder</span>
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <span onClick={() => setViewMode("list")}>
                <ListIcon isActive={viewMode === "list"} />
              </span>
              <span onClick={() => setViewMode("grid")}>
                <GridIcon isActive={viewMode === "grid"} />
              </span>
            </div>

            <button
              onClick={() => setShowPreviewPanel(!showPreviewPanel)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm ${
                showPreviewPanel
                  ? "bg-blue-50 text-blue-500 border border-blue-200"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span className="text-lg">👁️</span>
              <span>Preview</span>
            </button>
          </div>
        </div>

        {/* Folder Contents */}
        <div className="p-5 flex-grow overflow-y-auto">
          {/* Subfolders Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Subfolders
              </h3>
              <span className="text-sm text-gray-500">
                {folder.contents.subfolders.length} folders
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {folder.contents.subfolders.map(renderSubfolderItem)}
            </div>
          </div>

          <hr className="my-6 border-gray-300" />

          {/* Files Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Files</h3>
              <span className="text-sm text-gray-500">
                {folder.contents.files.length} files
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {folder.contents.files.map(renderFileItem)}
            </div>
          </div>
        </div>

        {/* Footer/Action Bar */}
        <footer className="h-12 bg-white border-t border-gray-200 flex items-center justify-between px-5 text-sm text-gray-600 sticky bottom-0">
          <div className="flex items-center space-x-3">
            <div className="px-2 py-0.5 bg-blue-500 text-white rounded-full font-bold text-xs">
              {selectedCount}
            </div>
            <div className="flex space-x-3 text-blue-500 font-medium">
              <span className="cursor-pointer hover:underline">Edit</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer hover:underline">Delete</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer hover:underline">Share</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer hover:underline">Move to...</span>
            </div>
          </div>

          <div className="flex space-x-3 text-blue-500 font-medium">
            <span
              className="cursor-pointer hover:underline"
              onClick={handleSelectAll}
            >
              Select all
            </span>
            <span className="text-gray-300">|</span>
            <span
              className="cursor-pointer hover:underline"
              onClick={handleDeselectAll}
            >
              Deselect all
            </span>
          </div>
        </footer>
      </div>

      {/* Right Sidebar - Detail Preview Panel */}
      {showPreviewPanel && (
        <DetailPreviewPanel
          selectedDetail={selectedDetail}
          onClose={() => setShowPreviewPanel(false)}
        />
      )}
    </div>
  );
};

/**
 * Main File Manager Component with routing between folder views
 */
const FileManagerWithFolderNavigation = () => {
  const [currentFolder, setCurrentFolder] = useState(null);

  const handleFolderClick = (folder) => {
    if (folder.id === 1) {
      // Folder A
      setCurrentFolder(FOLDER_A_CONTENTS);
    }
  };

  const handleBack = () => {
    setCurrentFolder(null);
  };

  if (currentFolder) {
    return <FolderView folder={currentFolder} onBack={handleBack} />;
  }

  return <TailwindFileManagerUI onFolderClick={handleFolderClick} />;
};

export default FileManagerWithFolderNavigation;
