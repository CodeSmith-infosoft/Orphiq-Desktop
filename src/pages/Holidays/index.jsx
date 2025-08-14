// import DynamicTable from "@/components/common/DynamicTable";
// import { BiPlus, BiEdit, BiTrash } from "react-icons/bi";
// import { useNavigate } from "react-router-dom";

// export default function Holidays() {
//   const navigate = useNavigate();

//   // Sample holiday data
//   const holidayData = [
//     {
//       id: 1,
//       name: "New Year",
//       date: "2025-01-01",
//       type: "Public Holiday",
//       description: "Celebration of the New Year",
//     },
//     {
//       id: 2,
//       name: "Republic Day",
//       date: "2025-01-26",
//       type: "National Holiday",
//       description: "Celebrating the adoption of the Indian Constitution",
//     },
//     {
//       id: 3,
//       name: "Diwali",
//       date: "2025-10-20",
//       type: "Festival",
//       description: "Festival of Lights",
//     },
//   ];

//   const holidayColumns = [
//     { key: "name", label: "Holiday Name", type: "text" },
//     { key: "date", label: "Date", type: "date" },
//     { key: "type", label: "Type", type: "text" },
//     { key: "description", label: "Description", type: "text" },
//     {
//       key: "actions",
//       label: "Actions",
//       type: "actions",
//       actions: [
//         {
//           label: "Edit",
//           icon: <BiEdit className="text-green-600" />,
//           onClick: (row) => navigate(`/holidays/${row.id}/edit`, { state: row }),
//         },
//         {
//           label: "Delete",
//           icon: <BiTrash className="text-red-600" />,
//           onClick: async (row) => {
//             if (window.confirm(`Delete holiday "${row.name}"?`)) {
//               await fetch(`/api/holidays/${row.id}`, { method: "DELETE" });
//               alert("Deleted successfully");
//             }
//           },
//         },
//       ],
//     },
//   ];

//   return (
//     <div className="p-5">
//       <div className="flex justify-end mb-5">
//         <button className="bg-[#6154a4] cursor-pointer flex items-center text-white py-3 px-8 rounded-full">
//           <BiPlus className="me-2 stroke-2" /> Add New Holiday
//         </button>
//       </div>

//       <DynamicTable
//         data={holidayData}
//         columns={holidayColumns}
//         title="Holidays"
//         itemsPerPage={10}
//         showSearch={true}
//         showPagination={true}
//       />
//     </div>
//   );
// }

import { useState } from "react";
import DynamicTable from "@/components/common/DynamicTable";
import { BiPlus, BiEdit, BiTrash } from "react-icons/bi";

export default function Holidays() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    date: "",
    type: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  // Sample holiday data
  const [holidayData, setHolidayData] = useState([
    {
      id: 1,
      name: "New Year",
      date: "2025-01-01",
      type: "Public Holiday",
      description: "Celebration of the New Year",
    },
    {
      id: 2,
      name: "Republic Day",
      date: "2025-01-26",
      type: "National Holiday",
      description: "Celebrating the adoption of the Indian Constitution",
    },
    {
      id: 3,
      name: "Diwali",
      date: "2025-10-20",
      type: "Festival",
      description: "Festival of Lights",
    },
  ]);

  const holidayColumns = [
    { key: "name", label: "Holiday Name", type: "text" },
    { key: "date", label: "Date", type: "date" },
    { key: "type", label: "Type", type: "text" },
    { key: "description", label: "Description", type: "text" },
    {
      key: "actions",
      label: "Actions",
      type: "actions",
      actions: [
        {
          label: "Edit",
          icon: <BiEdit className="text-green-600" />,
          onClick: (row) => {
            setFormData(row);
            setErrors({});
            setShowModal(true);
          },
        },
        {
          label: "Delete",
          icon: <BiTrash className="text-red-600" />,
          onClick: async (row) => {
            if (window.confirm(`Delete holiday "${row.name}"?`)) {
              setHolidayData((prev) => prev.filter((h) => h.id !== row.id));
              alert("Deleted successfully");
            }
          },
        },
      ],
    },
  ];

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Holiday name is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.type.trim()) newErrors.type = "Type is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (formData.id) {
      // Update
      setHolidayData((prev) =>
        prev.map((h) => (h.id === formData.id ? formData : h))
      );
    } else {
      // Add
      setHolidayData((prev) => [...prev, { ...formData, id: Date.now() }]);
    }

    setShowModal(false);
    setFormData({ id: null, name: "", date: "", type: "", description: "" });
  };

  return (
    <div className="p-5">
      <div className="flex justify-end mb-5">
        <button
          className="bg-[#6154a4] cursor-pointer flex items-center text-white py-3 px-8 rounded-full"
          onClick={() => {
            setFormData({
              id: null,
              name: "",
              date: "",
              type: "",
              description: "",
            });
            setErrors({});
            setShowModal(true);
          }}
        >
          <BiPlus className="me-2 stroke-2" /> Add New Holiday
        </button>
      </div>

      <DynamicTable
        data={holidayData}
        columns={holidayColumns}
        title="Holidays"
        itemsPerPage={10}
        showSearch={true}
        showPagination={true}
      />

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          {/* Blurred background */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Form */}
          <div className="relative bg-white rounded-lg shadow-lg p-6 w-full max-w-md z-[10000]">
            <h2 className="text-lg font-bold mb-4">
              {formData.id ? "Edit Holiday" : "Add Holiday"}
            </h2>
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-3">
                <label className="block text-sm font-medium">
                  Holiday Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`mt-2 block w-full border ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }  rounded-md px-3 py-2`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Date */}
              <div className="mb-3">
                <label className="block text-sm font-medium">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className={`mt-2 block w-full border ${
                    errors.date ? "border-red-500" : "border-gray-300"
                  }  rounded-md px-3 py-2`}
                />
                {errors.date && (
                  <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                )}
              </div>

              {/* Type */}
              <div className="mb-3">
                <label className="block text-sm font-medium">Type</label>
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className={`mt-2 block w-full border ${
                    errors.type ? "border-red-500" : "border-gray-300"
                  }  rounded-md px-3 py-2`}
                />
                {errors.type && (
                  <p className="text-red-500 text-xs mt-1">{errors.type}</p>
                )}
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="block text-sm font-medium">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className={`mt-2 block w-full border ${
                    errors.description ? "border-red-500" : "border-gray-300"
                  }  rounded-md px-3 py-2`}
                ></textarea>
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  className="px-6 py-2 cursor-pointer bg-gray-200 rounded-full"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#6154a4] text-white px-6 py-2 cursor-pointer rounded-full"
                >
                  {formData.id ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
