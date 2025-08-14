import { useState } from "react";

export default function DynamicTable({
  data = [],
  columns = [],
  itemsPerPage = 5,
  title = "Data Table",
  description = "",
  showPagination = true,
  showSearch = false,
  className = "",
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter data based on search term
  const filteredData = data.filter((item) => {
    if (!searchTerm) return true;
    return columns.some((column) => {
      const value = getNestedValue(item, column.key);
      return String(value).toLowerCase().includes(searchTerm.toLowerCase());
    });
  });

  // Calculate pagination values
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Helper function to get nested object values
  function getNestedValue(obj, path) {
    return path.split(".").reduce((current, key) => current?.[key], obj);
  }

  // Pagination handlers
  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  // Reset to first page when search changes
  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Render cell content based on column type
  const renderCell = (item, column) => {
    const value = getNestedValue(item, column.key);

    if (column.render) {
      return column.render(value, item);
    }

    switch (column.type) {
      case "image":
        return (
          <div className="flex items-center">
            <div className="flex-shrink-0 h-10 w-10">
              <img
                className="h-10 w-10 rounded-full object-cover border-2 border-gray-200"
                src={value || "/placeholder.svg?height=40&width=40"}
                alt={column.alt ? getNestedValue(item, column.alt) : "Image"}
              />
            </div>
            {column.showText && (
              <div className="ml-4">
                <div className="text-sm font-medium text-gray-900">
                  {getNestedValue(item, column.showText)}
                </div>
              </div>
            )}
          </div>
        );

      case "badge": {
        const badgeColor =
          column.colorMap?.[value] || "bg-gray-100 text-gray-800";
        return (
          <span
            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${badgeColor}`}
          >
            {value}
          </span>
        );
      }
      case "date":
        return new Date(value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });

      case "currency":
        return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
        }).format(value);

      case "actions":
        return (
          <div className="flex gap-2">
            {column.actions?.map((action, idx) => (
              <button
                key={idx}
                onClick={async () => {
                  try {
                    await action.onClick(item);
                  } catch (err) {
                    console.error("Action failed:", err);
                  }
                }}
                className={`px-2 py-2 text-lg flex items-center cursor-pointer bg-gray-100 rounded-md transition-colors ${
                  action.className || ""
                }`}
                title={action.label}
              >
                {action.icon && (
                  <span className="inline-block">{action.icon}</span>
                )}
                {action.showLabel && (
                  <span className="ml-1">{action.label}</span>
                )}
              </button>
            ))}
          </div>
        );

      default:
        return <span className="text-sm text-gray-900">{value}</span>;
    }
  };

  if (!data.length) {
    return (
      <div className={`container mx-auto p-6 ${className}`}>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500">No data available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg shadow-sm overflow-hidden ${className}`}
    >
      <div className="">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            </div>
            {showSearch && (
              <div className="w-64">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#6154a4] focus:border-[#6154a4]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                      column.headerClassName || ""
                    }`}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentData.map((item, index) => (
                <tr
                  key={item.id || index}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-6 py-4 whitespace-nowrap ${
                        column.cellClassName || ""
                      }`}
                    >
                      {renderCell(item, column)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {showPagination && totalPages > 1 && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
                <span className="font-medium">
                  {Math.min(endIndex, filteredData.length)}
                </span>{" "}
                of <span className="font-medium">{filteredData.length}</span>{" "}
                results
                {searchTerm && (
                  <span> (filtered from {data.length} total)</span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={goToPrevious}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>

                {/* Page numbers */}
                {totalPages <= 5 ? (
                  // Show all pages if 5 or fewer
                  Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
                          currentPage === page
                            ? "bg-blue-500 text-white"
                            : "bg-white border border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    )
                  )
                ) : (
                  // Show abbreviated pagination for more than 5 pages
                  <>
                    {currentPage > 3 && (
                      <>
                        <button
                          onClick={() => goToPage(1)}
                          className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                          1
                        </button>
                        {currentPage > 4 && (
                          <span className="text-gray-500">...</span>
                        )}
                      </>
                    )}

                    {Array.from({ length: 3 }, (_, i) => {
                      const page = currentPage - 1 + i;
                      if (page < 1 || page > totalPages) return null;
                      return (
                        <button
                          key={page}
                          onClick={() => goToPage(page)}
                          className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
                            currentPage === page
                              ? "bg-blue-500 text-white"
                              : "bg-white border border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}

                    {currentPage < totalPages - 2 && (
                      <>
                        {currentPage < totalPages - 3 && (
                          <span className="text-gray-500">...</span>
                        )}
                        <button
                          onClick={() => goToPage(totalPages)}
                          className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </>
                )}

                <button
                  onClick={goToNext}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
