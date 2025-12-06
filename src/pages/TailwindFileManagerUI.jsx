import { useState } from "react";

// --- Dummy Data ---
const DUMMY_FOLDERS = [
  {
    id: 1,
    name: "Folder A",
    isSelected: true,
    itemCount: 12,
    modified: "2024-01-15",
    description: "Main project folder",
  },
  {
    id: 2,
    name: "Folder B",
    isSelected: false,
    itemCount: 8,
    modified: "2024-01-14",
    description: "Archive folder",
  },
  {
    id: 3,
    name: "Folder C",
    isSelected: false,
    itemCount: 5,
    modified: "2024-01-13",
    description: "Documents folder",
  },
  {
    id: 4,
    name: "Folder D",
    isSelected: false,
    itemCount: 15,
    modified: "2024-01-12",
    description: "Media folder",
  },
  {
    id: 5,
    name: "Folder E",
    isSelected: false,
    itemCount: 3,
    modified: "2024-01-11",
    description: "Temporary folder",
  },
  {
    id: 6,
    name: "Folder F",
    isSelected: false,
    itemCount: 20,
    modified: "2024-01-10",
    description: "Shared folder",
  },
  {
    id: 7,
    name: "Folder G",
    isSelected: false,
    itemCount: 7,
    modified: "2024-01-09",
    description: "Backup folder",
  },
  {
    id: 8,
    name: "Folder H",
    isSelected: false,
    itemCount: 9,
    modified: "2024-01-08",
    description: "Resources folder",
  },
];

const DUMMY_FILES = [
  {
    id: 101,
    name: "Image 1",
    type: "image",
    size: "2.4 MB",
    modified: "2024-01-15",
    description: "A beautiful landscape image",
    dimensions: "1920x1080",
    format: "JPEG",
    url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 102,
    name: "Image 2",
    type: "image",
    size: "1.8 MB",
    modified: "2024-01-14",
    description: "Portrait photography",
    dimensions: "1080x1350",
    format: "PNG",
    url: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 103,
    name: "File 3",
    type: "file",
    size: "456 KB",
    modified: "2024-01-13",
    description: "Document file",
    fileType: "PDF",
    pages: 12,
    url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
  },
  {
    id: 104,
    name: "File 4",
    type: "file",
    size: "789 KB",
    modified: "2024-01-12",
    description: "Spreadsheet document",
    fileType: "Excel",
    sheets: 3,
    url: "https://file-examples.com/wp-content/storage/2017/02/file_example_XLS_10.xls",
  },
  {
    id: 105,
    name: "Image 5",
    type: "image",
    size: "3.1 MB",
    modified: "2024-01-11",
    description: "Nature photography",
    dimensions: "2560x1440",
    format: "JPEG",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 106,
    name: "Image 6",
    type: "image",
    size: "2.0 MB",
    modified: "2024-01-10",
    description: "Cityscape image",
    dimensions: "2048x1152",
    format: "JPEG",
    url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 107,
    name: "File 7",
    type: "file",
    size: "234 KB",
    modified: "2024-01-09",
    description: "Text document",
    fileType: "Word",
    pages: 5,
    url: "https://file-examples.com/wp-content/storage/2017/02/file-sample_100kB.doc",
  },
  {
    id: 108,
    name: "File 8",
    type: "file",
    size: "567 KB",
    modified: "2024-01-08",
    description: "Presentation file",
    fileType: "PowerPoint",
    slides: 15,
    url: "https://file-examples.com/wp-content/storage/2017/02/file-sample_1MB.ppt",
  },
];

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
            className={`w-32 h-32 flex items-center justify-center rounded-lg ${
              isFolder ? "bg-blue-50" : "bg-gray-100"
            }`}
          >
            <span className="text-5xl">
              {isFolder ? "📁" : data.type === "image" ? "🖼️" : "📄"}
            </span>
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
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button className="w-full py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
          Open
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
 * A File Manager/Archive UI built with Tailwind CSS.
 */
const TailwindFileManagerUI = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [showPreviewPanel, setShowPreviewPanel] = useState(true);

  const selectedCount = selectedItems.size;

  const handleFolderClick = (folder) => {
    setSelectedDetail({ type: "folder", data: folder });
    setShowPreviewPanel(true);
  };

  const handleFileClick = (file) => {
    setSelectedDetail({ type: "file", data: file });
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
      ...DUMMY_FOLDERS.map((f) => f.id),
      ...DUMMY_FILES.map((f) => f.id),
    ];
    setSelectedItems(new Set(allIds));
  };

  const handleDeselectAll = () => {
    setSelectedItems(new Set());
  };

  const renderFolderItem = (folder) => {
    const isSelected = selectedItems.has(folder.id);
    const isDetailSelected =
      selectedDetail?.type === "folder" &&
      selectedDetail?.data?.id === folder.id;

    return (
      <div
        key={folder.id}
        onClick={() => handleFolderClick(folder)}
        className={`bg-white p-4 flex justify-between items-center border rounded-lg shadow-sm h-16 cursor-pointer transition-all ${
          isDetailSelected
            ? "border-blue-500 border-2 bg-blue-50"
            : "border-gray-300 hover:border-blue-300"
        }`}
      >
        <div className="flex items-center flex-grow">
          <span className="text-xl mr-3 text-blue-400">📁</span>
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{folder.name}</div>
            <div className="text-xs text-gray-500">
              {folder.itemCount} items
            </div>
          </div>
        </div>
        {/* <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => {
            e.stopPropagation();
            handleCheckboxChange(folder.id);
          }}
          onClick={(e) => e.stopPropagation()}
          className="form-checkbox h-5 w-5 text-blue-600 rounded"
        /> */}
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
        onClick={() => handleFileClick(file)}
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
              <span className="cursor-pointer hover:underline">Edit</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer hover:underline">Delete</span>
              <span className="text-gray-300">|</span>
              <span className="cursor-pointer hover:underline">Share</span>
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

export default TailwindFileManagerUI;
