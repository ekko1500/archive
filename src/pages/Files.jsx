import { useState } from "react";
import DialogForm from "../components/DialogForm";

// --- Dummy Data ---
const DUMMY_FOLDERS = [
  {
    id: 1,
    name: "Folder A",
    isSelected: true,
    itemCount: 12,
    modified: "2024-01-15",
    description: "Main project folder",
    parentId: null,
  },
  {
    id: 2,
    name: "Folder B",
    isSelected: false,
    itemCount: 8,
    modified: "2024-01-14",
    description: "Archive folder",
    parentId: null,
  },
  {
    id: 3,
    name: "Folder C",
    isSelected: false,
    itemCount: 5,
    modified: "2024-01-13",
    description: "Documents folder",
    parentId: null,
  },
  {
    id: 4,
    name: "Folder D",
    isSelected: false,
    itemCount: 15,
    modified: "2024-01-12",
    description: "Media folder",
    parentId: null,
  },
  {
    id: 5,
    name: "Folder E",
    isSelected: false,
    itemCount: 3,
    modified: "2024-01-11",
    description: "Temporary folder",
    parentId: null,
  },
  {
    id: 6,
    name: "Folder F",
    isSelected: false,
    itemCount: 20,
    modified: "2024-01-10",
    description: "Shared folder",
    parentId: null,
  },
  {
    id: 7,
    name: "Folder G",
    isSelected: false,
    itemCount: 7,
    modified: "2024-01-09",
    description: "Backup folder",
    parentId: null,
  },
  {
    id: 8,
    name: "Folder H",
    isSelected: false,
    itemCount: 9,
    modified: "2024-01-08",
    description: "Resources folder",
    parentId: null,
  },
  {
    id: 9,
    name: "Subfolder A1",
    isSelected: false,
    itemCount: 4,
    modified: "2024-01-14",
    description: "Subfolder in Folder A",
    parentId: 1,
  },
  {
    id: 10,
    name: "Subfolder A2",
    isSelected: false,
    itemCount: 3,
    modified: "2024-01-13",
    description: "Another subfolder in Folder A",
    parentId: 1,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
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
    parentId: null,
  },
  {
    id: 109,
    name: "File in Folder A",
    type: "file",
    size: "123 KB",
    modified: "2024-01-14",
    description: "File inside Folder A",
    fileType: "PDF",
    pages: 2,
    url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    parentId: 1,
  },
  {
    id: 110,
    name: "Image in Folder A",
    type: "image",
    size: "1.5 MB",
    modified: "2024-01-13",
    description: "Image inside Folder A",
    dimensions: "1920x1080",
    format: "JPEG",
    url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    parentId: 1,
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
const DetailPreviewPanel = ({ selectedDetail, onClose, onOpen, onDownload, onShare }) => {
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
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Item Details</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>
      </div>

      <div className="flex-grow overflow-y-auto p-6">
        <div className="flex justify-center mb-6">
          {!isFolder && data.type === "video" && data.url ? (
            <div className="w-full max-w-sm">
              <video
                src={data.url}
                className="w-full rounded-lg"
                controls
                style={{ maxHeight: "300px" }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ) : !isFolder && data.type === "image" && data.url ? (
            <div className="w-full max-w-sm">
              <img
                src={data.url}
                alt={data.name}
                className="w-full rounded-lg object-contain"
                style={{ maxHeight: "300px" }}
              />
            </div>
          ) : (
            <div
              className={`w-32 h-32 flex items-center justify-center rounded-lg ${
                isFolder ? "bg-blue-50" : "bg-gray-100"
              }`}
            >
              <span className="text-5xl">
                {isFolder ? "📁" : data.type === "image" ? "🖼️" : data.type === "video" ? "🎥" : "📄"}
              </span>
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">
          {data.name}
        </h2>

        <div className="mb-6">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              isFolder
                ? "bg-blue-100 text-blue-800"
                : data.type === "image"
                ? "bg-green-100 text-green-800"
                : data.type === "video"
                ? "bg-purple-100 text-purple-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {isFolder ? "Folder" : data.type === "image" ? "Image" : data.type === "video" ? "Video" : "Document"}
          </span>
        </div>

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

          {!isFolder && data.type === "video" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Format
                </label>
                <p className="text-sm text-gray-700 mt-1">{data.fileType || "Video"}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </label>
                <p className="text-sm text-gray-700 mt-1">Video File</p>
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

      <div className="p-4 border-t border-gray-200 space-y-2">
        <button
          onClick={onOpen}
          className="w-full py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
        >
          Open
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onDownload}
            className="py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Download
          </button>
          <button
            onClick={onShare}
            className="py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Share
          </button>
        </div>
      </div>
    </div>
  );
};

const Files = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [showPreviewPanel, setShowPreviewPanel] = useState(true);
  const [folders, setFolders] = useState(DUMMY_FOLDERS);
  const [files, setFiles] = useState(DUMMY_FILES);
  const [currentFolderId, setCurrentFolderId] = useState(null);
  const [folderPath, setFolderPath] = useState([]);
  const [folderDialogOpen, setFolderDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const selectedCount = selectedItems.size;

  const getCurrentFolders = () => {
    return folders.filter((folder) => folder.parentId === currentFolderId);
  };

  const getCurrentFiles = () => {
    return files.filter((file) => file.parentId === currentFolderId);
  };

  const getCurrentFolderName = () => {
    if (currentFolderId === null) return "Root";
    const folder = folders.find((f) => f.id === currentFolderId);
    return folder ? folder.name : "Unknown";
  };

  const navigateToFolder = (folder) => {
    setCurrentFolderId(folder.id);
    setFolderPath([...folderPath, folder]);
    setSelectedDetail({ type: "folder", data: folder });
    setShowPreviewPanel(true);
    setSelectedItems(new Set());
  };

  const navigateBack = () => {
    if (folderPath.length === 0) {
      setCurrentFolderId(null);
    } else {
      const newPath = [...folderPath];
      newPath.pop();
      setFolderPath(newPath);
      if (newPath.length === 0) {
        setCurrentFolderId(null);
      } else {
        setCurrentFolderId(newPath[newPath.length - 1].id);
      }
    }
    setSelectedItems(new Set());
  };

  const navigateToPath = (index) => {
    if (index === -1) {
      setCurrentFolderId(null);
      setFolderPath([]);
    } else {
      const newPath = folderPath.slice(0, index + 1);
      setFolderPath(newPath);
      setCurrentFolderId(newPath[newPath.length - 1].id);
    }
    setSelectedItems(new Set());
  };

  const handleFolderClick = (folder) => {
    navigateToFolder(folder);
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
    const currentFolders = getCurrentFolders();
    const currentFiles = getCurrentFiles();
    const allIds = [
      ...currentFolders.map((f) => f.id),
      ...currentFiles.map((f) => f.id),
    ];
    setSelectedItems(new Set(allIds));
  };

  const handleDeselectAll = () => {
    setSelectedItems(new Set());
  };

  const handleUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.onchange = (e) => {
      const uploadedFiles = Array.from(e.target.files);
      console.log("Files to upload:", uploadedFiles);
      
      const newFiles = uploadedFiles.map((file, index) => {
        const maxId = Math.max(...folders.map((f) => f.id), ...files.map((f) => f.id));
        
        let fileType = "file";
        if (file.type.startsWith("image/")) {
          fileType = "image";
        } else if (file.type.startsWith("video/")) {
          fileType = "video";
        }
        
        const fileUrl = URL.createObjectURL(file);
        
        return {
          id: maxId + index + 1,
          name: file.name,
          type: fileType,
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          modified: new Date().toISOString().split("T")[0],
          description: `Uploaded file: ${file.name}`,
          fileType: file.name.split(".").pop().toUpperCase(),
          parentId: currentFolderId,
          url: fileUrl,
          fileObject: file,
        };
      });
      
      setFiles([...files, ...newFiles]);
      alert(`Uploaded ${uploadedFiles.length} file(s) to current location!`);
    };
    input.click();
  };

  const handleAddFolder = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.target);
    const folderName = formData.get("folderName");
    const folderDescription = formData.get("folderDescription");
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    if (folderName && folderName.trim()) {
      const newFolder = {
        id: Math.max(...folders.map((f) => f.id), ...files.map((f) => f.id), 0) + 1,
        name: folderName.trim(),
        isSelected: false,
        itemCount: 0,
        modified: new Date().toISOString().split("T")[0],
        description: folderDescription?.trim() || "New folder",
        parentId: currentFolderId,
      };
      setFolders([...folders, newFolder]);
      setIsLoading(false);
      setFolderDialogOpen(false);
      
      // Reset form
      e.target.reset();
    } else {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    if (selectedDetail) {
      if (selectedDetail.type === "folder") {
        navigateToFolder(selectedDetail.data);
      } else {
        if (selectedDetail.data.url) {
          window.open(selectedDetail.data.url, "_blank");
        } else {
          alert(`Opening file: ${selectedDetail.data.name}`);
        }
      }
    }
  };

  const handleDownload = () => {
    if (selectedDetail && selectedDetail.type === "file") {
      if (selectedDetail.data.url) {
        const link = document.createElement("a");
        link.href = selectedDetail.data.url;
        link.download = selectedDetail.data.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        alert(`Downloading: ${selectedDetail.data.name}`);
      } else {
        alert(`Downloading: ${selectedDetail.data.name}`);
      }
    } else if (selectedDetail && selectedDetail.type === "folder") {
      alert(`Cannot download folder. Please select files to download.`);
    }
  };

  const handleShare = () => {
    if (selectedDetail) {
      const itemName = selectedDetail.data.name;
      const shareText = `Check out this ${selectedDetail.type}: ${itemName}`;
      
      if (navigator.share) {
        navigator.share({
          title: itemName,
          text: shareText,
        }).catch((err) => console.log("Error sharing:", err));
      } else {
        navigator.clipboard.writeText(shareText).then(() => {
          alert(`Share link copied to clipboard: ${itemName}`);
        }).catch(() => {
          alert(`Sharing: ${itemName}`);
        });
      }
    }
  };

  const handleEdit = () => {
    if (selectedItems.size === 0) {
      alert("Please select items to edit.");
      return;
    }
    
    const selectedArray = Array.from(selectedItems);
    const itemsToEdit = [
      ...folders.filter((f) => selectedArray.includes(f.id)),
      ...files.filter((f) => selectedArray.includes(f.id)),
    ];
    
    alert(`Editing ${itemsToEdit.length} item(s):\n${itemsToEdit.map((item) => item.name).join(", ")}`);
  };

  const handleDelete = () => {
    if (selectedItems.size === 0) {
      alert("Please select items to delete.");
      return;
    }
    
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedItems.size} item(s)?`
    );
    
    if (confirmDelete) {
      const selectedArray = Array.from(selectedItems);
      setFolders(folders.filter((f) => !selectedArray.includes(f.id)));
      setFiles(files.filter((f) => !selectedArray.includes(f.id)));
      setSelectedItems(new Set());
      
      if (selectedDetail) {
        const deletedId = selectedDetail.data.id;
        if (selectedArray.includes(deletedId)) {
          setSelectedDetail(null);
        }
      }
      
      alert(`${selectedArray.length} item(s) deleted successfully!`);
    }
  };

  const handleShareSelected = () => {
    if (selectedItems.size === 0) {
      alert("Please select items to share.");
      return;
    }
    
    const selectedArray = Array.from(selectedItems);
    const itemsToShare = [
      ...folders.filter((f) => selectedArray.includes(f.id)),
      ...files.filter((f) => selectedArray.includes(f.id)),
    ];
    
    const shareText = `Sharing ${itemsToShare.length} item(s):\n${itemsToShare.map((item) => item.name).join(", ")}`;
    
    if (navigator.share) {
      navigator.share({
        title: "Shared Items",
        text: shareText,
      }).catch((err) => console.log("Error sharing:", err));
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        alert(`Share information copied to clipboard!`);
      }).catch(() => {
        alert(shareText);
      });
    }
  };

  const renderFolderItem = (folder) => {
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
        <div className="h-28 bg-gray-100 border border-dashed border-gray-400 flex items-center justify-center mb-2 overflow-hidden rounded relative">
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
          ) : file.type === "video" && file.url ? (
            <>
              <video
                src={file.url}
                className="w-full h-full object-cover"
                controls={false}
                muted
                onMouseEnter={(e) => {
                  e.target.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  e.target.pause();
                  e.target.currentTime = 0;
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML =
                    '<div class="text-gray-500 text-sm">🎥 Video</div>';
                }}
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-white bg-opacity-80 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-gray-800 ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </>
          ) : (
            <div className="text-gray-500 text-sm">
              {file.type === "image" ? "🖼️ Image" : file.type === "video" ? "🎥 Video" : "📄 File"}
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
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex justify-between items-center p-4 bg-white border-b border-gray-200">
        <div className="flex space-x-4">
          <button
            onClick={handleUpload}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            <span className="text-lg">⬆️</span>
            <span>Upload</span>
          </button>
          <button
            onClick={() => setFolderDialogOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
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

      {/* Breadcrumb Navigation */}
      {(currentFolderId !== null || folderPath.length > 0) && (
        <div className="px-5 pt-4 pb-2 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-2 text-sm">
            <button
              onClick={() => navigateToPath(-1)}
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Root
            </button>
            {folderPath.map((folder, index) => (
              <div key={folder.id} className="flex items-center space-x-2">
                <span className="text-gray-400">/</span>
                <button
                  onClick={() => navigateToPath(index)}
                  className="text-blue-500 hover:text-blue-700 font-medium"
                >
                  {folder.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-grow overflow-hidden">
        <div className="p-5 flex-grow overflow-y-auto">
          {/* Back Button */}
          {currentFolderId !== null && (
            <div className="mb-4">
              <button
                onClick={navigateBack}
                className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                <span className="text-lg">←</span>
                <span>Back</span>
              </button>
            </div>
          )}

          {/* Folders */}
          {getCurrentFolders().length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 mb-6">
                {getCurrentFolders().map(renderFolderItem)}
              </div>
              {getCurrentFiles().length > 0 && (
                <hr className="my-6 border-gray-300" />
              )}
            </>
          )}

          {/* Files */}
          {getCurrentFiles().length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {getCurrentFiles().map(renderFileItem)}
            </div>
          )}

          {/* Empty State */}
          {getCurrentFolders().length === 0 && getCurrentFiles().length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500">
              <div className="text-5xl mb-4">📁</div>
              <p className="text-lg font-medium mb-2">This folder is empty</p>
              <p className="text-sm">Upload files or create folders to get started</p>
            </div>
          )}
        </div>

        {/* Right Sidebar - Detail Preview Panel */}
        {showPreviewPanel && (
          <DetailPreviewPanel
            selectedDetail={selectedDetail}
            onClose={() => setShowPreviewPanel(false)}
            onOpen={handleOpen}
            onDownload={handleDownload}
            onShare={handleShare}
          />
        )}
      </div>

      {/* Footer/Action Bar */}
      <footer className="h-12 bg-white border-t border-gray-200 flex items-center justify-between px-5 text-sm text-gray-600 sticky bottom-0">
        <div className="flex items-center space-x-3">
          <div className="px-2 py-0.5 bg-blue-500 text-white rounded-full font-bold text-xs">
            {selectedCount}
          </div>
          <div className="flex space-x-3 text-blue-500 font-medium">
            <span
              onClick={handleEdit}
              className="cursor-pointer hover:underline"
            >
              Edit
            </span>
            <span className="text-gray-300">|</span>
            <span
              onClick={handleDelete}
              className="cursor-pointer hover:underline"
            >
              Delete
            </span>
            <span className="text-gray-300">|</span>
            <span
              onClick={handleShareSelected}
              className="cursor-pointer hover:underline"
            >
              Share
            </span>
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

      {/* Dialog Form for Creating New Folder */}
      <DialogForm
        open={folderDialogOpen}
        onOpenChange={setFolderDialogOpen}
        title="Create New Folder"
        description="Enter a name for the new folder. You can optionally add a description."
        onSubmit={handleAddFolder}
        submitLabel="Create Folder"
        isLoading={isLoading}
        size="default"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Folder Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="folderName"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Documents, Images, Projects"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="folderDescription"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Optional description for the folder..."
            />
          </div>
        </div>
      </DialogForm>
    </div>
  );
};

export default Files;

