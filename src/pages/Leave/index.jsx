// import DynamicTable from "@/components/common/DynamicTable";
// import { BiPlus, BiEdit, BiTrash } from "react-icons/bi";
// import { useNavigate } from "react-router-dom";

// export default function Leave() {
//   const navigate = useNavigate();

//   // Sample leave data
//   const leaveData = [
//     {
//       id: 1,
//       employeeName: "Rajesh Kumar",
//       leaveType: "Annual Leave",
//       startDate: "2025-08-15",
//       endDate: "2025-08-20",
//       reason: "Family vacation",
//       status: "Approved",
//     },
//     {
//       id: 2,
//       employeeName: "Mahesh Kumar",
//       leaveType: "Sick Leave",
//       startDate: "2025-08-05",
//       endDate: "2025-08-07",
//       reason: "Flu and rest",
//       status: "Pending",
//     },
//     {
//       id: 3,
//       employeeName: "Suresh Patel",
//       leaveType: "Casual Leave",
//       startDate: "2025-07-28",
//       endDate: "2025-07-29",
//       reason: "Personal work",
//       status: "Rejected",
//     },
//   ];

//   const leaveColumns = [
//     { key: "employeeName", label: "Employee", type: "text" },
//     { key: "leaveType", label: "Leave Type", type: "text" },
//     { key: "startDate", label: "Start Date", type: "date" },
//     { key: "endDate", label: "End Date", type: "date" },
//     { key: "reason", label: "Reason", type: "text" },
//     {
//       key: "status",
//       label: "Status",
//       type: "badge",
//       colorMap: {
//         Approved: "bg-green-100 text-green-800",
//         Pending: "bg-yellow-100 text-yellow-800",
//         Rejected: "bg-red-100 text-red-800",
//       },
//     },
//     {
//       key: "actions",
//       label: "Actions",
//       type: "actions",
//       actions: [
//         {
//           label: "Edit",
//           icon: <BiEdit className="text-green-600" />,
//           onClick: (row) => navigate(`/leave/${row.id}/edit`, { state: row }),
//         },
//         {
//           label: "Delete",
//           icon: <BiTrash className="text-red-600" />,
//           onClick: async (row) => {
//             if (window.confirm(`Delete leave record for "${row.employeeName}"?`)) {
//               await fetch(`/api/leave/${row.id}`, { method: "DELETE" });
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
//           <BiPlus className="me-2 stroke-2" /> Add New Leave
//         </button>
//       </div>

//       <DynamicTable
//         data={leaveData}
//         columns={leaveColumns}
//         title="Leave Records"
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

export default function Leave() {
  const [leaveData, setLeaveData] = useState([
    {
      id: 1,
      employeeName: "Rajesh Kumar",
      leaveType: "Annual Leave",
      startDate: "2025-08-15",
      endDate: "2025-08-20",
      reason: "Family vacation",
      status: "Approved",
    },
    {
      id: 2,
      employeeName: "Mahesh Kumar",
      leaveType: "Sick Leave",
      startDate: "2025-08-05",
      endDate: "2025-08-07",
      reason: "Flu and rest",
      status: "Pending",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingLeave, setEditingLeave] = useState(null);
  const [errors, setErrors] = useState({});

  const leaveTypes = [
    "Annual Leave",
    "Sick Leave",
    "Casual Leave",
    "Maternity Leave",
    "Paternity Leave",
  ];

  // Validation
  const validateForm = (formData) => {
    let newErrors = {};

    if (!formData.employeeName.trim())
      newErrors.employeeName = "Employee name is required.";
    if (!formData.leaveType) newErrors.leaveType = "Leave type is required.";
    if (!formData.startDate) newErrors.startDate = "Start date is required.";
    if (!formData.endDate) newErrors.endDate = "End date is required.";
    if (
      formData.startDate &&
      formData.endDate &&
      formData.startDate > formData.endDate
    ) {
      newErrors.endDate = "End date cannot be before start date.";
    }
    if (!formData.reason.trim()) newErrors.reason = "Reason is required.";
    if (formData.reason.length < 10)
      newErrors.reason = "Reason must be at least 10 characters long.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save Leave (Add or Update)
  const handleSave = (formData) => {
    if (!validateForm(formData)) return;

    if (editingLeave) {
      // Update
      setLeaveData((prev) =>
        prev.map((leave) =>
          leave.id === editingLeave.id ? { ...formData, id: leave.id } : leave
        )
      );
    } else {
      // Add new
      setLeaveData((prev) => [
        ...prev,
        { ...formData, id: Date.now(), status: "Pending" },
      ]);
    }

    setShowModal(false);
    setEditingLeave(null);
    setErrors({});
  };

  // Delete Leave
  const handleDelete = (row) => {
    if (window.confirm(`Delete leave record for "${row.employeeName}"?`)) {
      setLeaveData((prev) => prev.filter((leave) => leave.id !== row.id));
    }
  };

  const leaveColumns = [
    { key: "employeeName", label: "Employee", type: "text" },
    { key: "leaveType", label: "Leave Type", type: "text" },
    { key: "startDate", label: "Start Date", type: "date" },
    { key: "endDate", label: "End Date", type: "date" },
    { key: "reason", label: "Reason", type: "text" },
    {
      key: "status",
      label: "Status",
      type: "badge",
      colorMap: {
        Approved: "bg-green-100 text-green-800",
        Pending: "bg-yellow-100 text-yellow-800",
        Rejected: "bg-red-100 text-red-800",
      },
    },
    {
      key: "actions",
      label: "Actions",
      type: "actions",
      actions: [
        {
          label: "Edit",
          icon: <BiEdit className="text-green-600" />,
          onClick: (row) => {
            setEditingLeave(row);
            setShowModal(true);
          },
        },
        {
          label: "Delete",
          icon: <BiTrash className="text-red-600" />,
          onClick: handleDelete,
        },
      ],
    },
  ];

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex justify-end mb-5">
        <button
          onClick={() => {
            setEditingLeave(null);
            setShowModal(true);
          }}
          className="bg-[#6154a4] cursor-pointer flex items-center text-white py-3 px-8 rounded-full"
        >
          <BiPlus className="me-2 stroke-2" /> Add New Leave
        </button>
      </div>

      {/* Table */}
      <DynamicTable
        data={leaveData}
        columns={leaveColumns}
        title="Leave Records"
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
          <div className="bg-white p-6 rounded-lg shadow-lg border w-full max-w-lg relative">
            <h2 className="text-xl font-semibold mb-4">
              {editingLeave ? "Update Leave" : "Add Leave"}
            </h2>

            {/* Form */}
            <LeaveForm
              initialData={editingLeave}
              onCancel={() => {
                setShowModal(false);
                setEditingLeave(null);
                setErrors({});
              }}
              onSave={handleSave}
              errors={errors}
              leaveTypes={leaveTypes}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Leave Form Component
function LeaveForm({ initialData, onCancel, onSave, errors, leaveTypes }) {
  const [formData, setFormData] = useState(
    initialData || {
      employeeName: "",
      leaveType: "",
      startDate: "",
      endDate: "",
      reason: "",
      status: "Pending",
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Employee Name */}
      <div>
        <label className="block text-sm font-medium mb-1">Employee Name</label>
        <input
          type="text"
          value={formData.employeeName}
          onChange={(e) =>
            setFormData({ ...formData, employeeName: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.employeeName ? "border-red-500" : "border-gray-300"
          }  rounded-md px-3 py-2`}
        />
        {errors.employeeName && (
          <p className="text-red-500 text-sm mt-1">{errors.employeeName}</p>
        )}
      </div>

      {/* Leave Type */}
      <div>
        <label className="block text-sm font-medium mb-1">Leave Type</label>
        <select
          value={formData.leaveType}
          onChange={(e) =>
            setFormData({ ...formData, leaveType: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.leaveType ? "border-red-500" : "border-gray-300"
          }  rounded-md px-3 py-2`}
        >
          <option value="">Select Leave Type</option>
          {leaveTypes.map((type, i) => (
            <option key={i} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.leaveType && (
          <p className="text-red-500 text-sm mt-1">{errors.leaveType}</p>
        )}
      </div>

      {/* Start Date */}
      <div>
        <label className="block text-sm font-medium mb-1">Start Date</label>
        <input
          type="date"
          value={formData.startDate}
          onChange={(e) =>
            setFormData({ ...formData, startDate: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.startDate ? "border-red-500" : "border-gray-300"
          }  rounded-md px-3 py-2`}
        />
        {errors.startDate && (
          <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>
        )}
      </div>

      {/* End Date */}
      <div>
        <label className="block text-sm font-medium mb-1">End Date</label>
        <input
          type="date"
          value={formData.endDate}
          onChange={(e) =>
            setFormData({ ...formData, endDate: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.endDate ? "border-red-500" : "border-gray-300"
          }  rounded-md px-3 py-2`}
        />
        {errors.endDate && (
          <p className="text-red-500 text-sm mt-1">{errors.endDate}</p>
        )}
      </div>

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium mb-1">Reason</label>
        <textarea
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          className={`mt-2 block w-full border ${
            errors.reason ? "border-red-500" : "border-gray-300"
          }  rounded-md px-3 py-2`}
          rows="3"
        ></textarea>
        {errors.reason && (
          <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-2">
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 px-4 py-2 cursor-pointer rounded-full"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-[#6154a4] text-white px-6 py-2 cursor-pointer rounded-full"
        >
          {initialData ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}
