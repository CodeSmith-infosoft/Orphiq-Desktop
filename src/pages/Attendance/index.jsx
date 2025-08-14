import { useEffect, useState } from "react";
import DynamicTable from "@/components/common/DynamicTable";
import { BiEdit, BiTrash } from "react-icons/bi";
import { MdPublishedWithChanges } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { allAttendance } from "@/redux/action/attendance.action";
import { getHours, minutesToHoursMinutes } from "@/lib/utils";

export default function Attendance() {
  const [selectedEmployee, setSelectedEmployee] = useState("self");
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [requestRow, setRequestRow] = useState(null);
  const [updateRow, setUpdateRow] = useState(null);
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.auth);
  const { attendanceData } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(allAttendance(data.id));
  }, []);

  const employees = [
    { id: "self", name: "Rajesh Kumar" },
    { id: "emp002", name: "Mahesh Kumar" },
  ];

  // Request form submit (store request, no data change)
  const handleRequestSubmit = (formData) => {
    setShowRequestModal(false);
    setRequestRow(null);
  };

  // Update form submit (actual update in attendanceData)
  const handleUpdateSubmit = (formData) => {
    setShowUpdateModal(false);
    setUpdateRow(null);
  };

  const attendanceColumns = [
    { key: "workDate", label: "Date", type: "date" },
    {
      key: "totalWorkMinutes",
      label: "Status",
      type: "badge",
      render: (value, item) => {
        const data = getStatus(value, item);
        return (
          <div
            className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${data[1]}`}
          >
            {data[0]}
          </div>
        );
      },
    },
    {
      key: "clockInTimes",
      label: "Clock In",
      type: "text",
      render: (value) => {
        let time = getHours(value[0]);
        return (
          <span>
            {String(time[0]).padStart(2, "0")}:
            {String(time[1]).padStart(2, "0")}
          </span>
        );
      },
    },
    {
      key: "clockOutTimes",
      label: "Clock Out",
      type: "text",
      render: (value) => {
        let time = getHours(value[0]);
        return value[0] ? (
          <span>
            {String(time[0]).padStart(2, "0")}:
            {String(time[1]).padStart(2, "0")}
          </span>
        ) : (
          <></>
        );
      },
    },
    {
      key: "totalWorkMinutes",
      label: "Total Time",
      type: "text",
      render: (value) => {
        let time = minutesToHoursMinutes(value);
        return (
          <span>
            {String(time[0]).padStart(2, "0")}:
            {String(time[1]).padStart(2, "0")}
          </span>
        );
      },
    },
    {
      key: "totalBreakMinutes",
      label: "Break Time",
      type: "text",
      render: (value) => {
        let time = minutesToHoursMinutes(value);
        return (
          <span>
            {String(time[0]).padStart(2, "0")}:
            {String(time[1]).padStart(2, "0")}
          </span>
        );
      },
    },
    {
      key: "totalWorkMinutes",
      label: "Overtime",
      type: "text",
      render: (value) => {
        let time = minutesToHoursMinutes(value);
        return (
          <span>
            {time[0] > 8 || (time[0] === 8 && time[1] > 0) ? (
              <>
                {String(time[0]).padStart(2, "0")}:
                {String(time[1]).padStart(2, "0")}
              </>
            ) : "00:00"}
          </span>
        );
      },
    },
    {
      key: "actions",
      label: "Actions",
      type: "actions",
      actions: [
        {
          label: "Request Change",
          icon: <MdPublishedWithChanges className="text-yellow-600" />,
          onClick: (row) => {
            setRequestRow(row);
            setShowRequestModal(true);
          },
        },
        {
          label: "Edit",
          icon: <BiEdit className="text-green-600" />,
          onClick: (row) => {
            setUpdateRow(row);
            setShowUpdateModal(true);
          },
        },
      ],
    },
  ];

  const getStatus = (minutes, item) => {
    const totalTime = minutesToHoursMinutes(minutes);
    const clockInTime = getHours(item.clockInTimes[0]);
    if (totalTime[0] >= 4 && totalTime[0] < 8) {
      return ["Half Day", "bg-blue-100 text-blue-800"];
    } else if (
      clockInTime[0] > 9 ||
      (clockInTime[1] > 15 && clockInTime[0] === 9)
    ) {
      return ["Late", "bg-yellow-100 text-yellow-800"];
    } else {
      return ["Present", "bg-green-100 text-green-800"];
    }
  };

  return (
    <div className="p-5">
      {/* Employee Selector */}
      <div className="mb-4 flex items-center space-x-2">
        <label className="font-medium">Select Employee:</label>
        <select
          value={selectedEmployee}
          onChange={(e) => setSelectedEmployee(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="self">My Attendance</option>
          {employees
            .filter((emp) => emp.id !== "self")
            .map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name}
              </option>
            ))}
        </select>
      </div>

      {/* Attendance Table */}
      <DynamicTable
        data={attendanceData}
        columns={attendanceColumns}
        title="Attendance Records"
        itemsPerPage={10}
        showSearch={true}
        showPagination={true}
      />

      {/* Request Change Modal */}
      {showRequestModal && (
        <Modal
          title="Request Attendance Change"
          onClose={() => setShowRequestModal(false)}
        >
          <RequestChangeForm
            initialData={requestRow}
            onCancel={() => setShowRequestModal(false)}
            onSubmit={handleRequestSubmit}
          />
        </Modal>
      )}

      {/* Update Modal */}
      {showUpdateModal && (
        <Modal
          title="Update Attendance"
          onClose={() => setShowUpdateModal(false)}
        >
          <UpdateForm
            initialData={updateRow}
            onCancel={() => setShowUpdateModal(false)}
            onSubmit={handleUpdateSubmit}
          />
        </Modal>
      )}
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="bg-white p-6 rounded-lg shadow-lg border w-full max-w-md relative z-10">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function RequestChangeForm({ initialData, onCancel, onSubmit }) {
  const [formData, setFormData] = useState({
    date: initialData?.date || "",
    clockIn: initialData?.clockIn || "",
    clockOut: initialData?.clockOut || "",
    breakTime: initialData?.breakTime || "1h 0m",
    reason: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.clockIn) newErrors.clockIn = "Time In is required.";
    if (!formData.clockOut) newErrors.clockOut = "Time Out is required.";
    if (formData.clockIn && formData.clockOut) {
      const inTime = new Date(`2000-01-01T${formData.clockIn}`);
      const outTime = new Date(`2000-01-01T${formData.clockOut}`);
      if (outTime <= inTime) {
        newErrors.clockOut = "Time Out must be later than Time In.";
      }
    }
    if (!formData.reason.trim()) {
      newErrors.reason = "Reason is required.";
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = "Reason must be at least 10 characters long.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Date */}
      <div>
        <label className="block text-sm font-medium mb-1">Date</label>
        <input
          type="date"
          value={formData.date}
          readOnly
          className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
        />
      </div>

      {/* Clock In */}
      <div>
        <label className="block text-sm font-medium mb-1">Clock In</label>
        <input
          type="time"
          value={formData.clockIn}
          onChange={(e) =>
            setFormData({ ...formData, clockIn: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.clockIn ? "border-red-500" : "border-gray-300"
          } rounded-md px-3 py-2`}
        />
        {errors.clockIn && (
          <p className="text-red-500 text-sm mt-1">{errors.clockIn}</p>
        )}
      </div>

      {/* Clock Out */}
      <div>
        <label className="block text-sm font-medium mb-1">Clock Out</label>
        <input
          type="time"
          value={formData.clockOut}
          onChange={(e) =>
            setFormData({ ...formData, clockOut: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.clockOut ? "border-red-500" : "border-gray-300"
          } rounded-md px-3 py-2`}
        />
        {errors.clockOut && (
          <p className="text-red-500 text-sm mt-1">{errors.clockOut}</p>
        )}
      </div>

      {/* Break Time */}
      <div>
        <label className="block text-sm font-medium mb-1">Break Time</label>
        <input
          type="text"
          value={formData.breakTime}
          onChange={(e) =>
            setFormData({ ...formData, breakTime: e.target.value })
          }
          placeholder="e.g. 1h 0m"
          className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium mb-1">Reason</label>
        <textarea
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          rows={3}
          className={`mt-2 block w-full border ${
            errors.reason ? "border-red-500" : "border-gray-300"
          } rounded-md px-3 py-2`}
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
          Submit Request
        </button>
      </div>
    </form>
  );
}

function UpdateForm({ initialData, onCancel, onSubmit }) {
  const [formData, setFormData] = useState({
    date: initialData?.date || "",
    clockIn: initialData?.clockIn || "",
    clockOut: initialData?.clockOut || "",
    breakTime: initialData?.breakTime || "1h 0m",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.clockIn) newErrors.clockIn = "Time In is required.";
    if (!formData.clockOut) newErrors.clockOut = "Time Out is required.";
    if (formData.clockIn && formData.clockOut) {
      const inTime = new Date(`2000-01-01T${formData.clockIn}`);
      const outTime = new Date(`2000-01-01T${formData.clockOut}`);
      if (outTime <= inTime) {
        newErrors.clockOut = "Time Out must be later than Time In.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Date */}
      <div>
        <label className="block text-sm font-medium mb-1">Date</label>
        <input
          type="date"
          value={formData.date}
          readOnly
          className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100"
        />
      </div>

      {/* Clock In */}
      <div>
        <label className="block text-sm font-medium mb-1">Clock In</label>
        <input
          type="time"
          value={formData.clockIn}
          onChange={(e) =>
            setFormData({ ...formData, clockIn: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.clockIn ? "border-red-500" : "border-gray-300"
          } rounded-md px-3 py-2`}
        />
        {errors.clockIn && (
          <p className="text-red-500 text-sm mt-1">{errors.clockIn}</p>
        )}
      </div>

      {/* Clock Out */}
      <div>
        <label className="block text-sm font-medium mb-1">Clock Out</label>
        <input
          type="time"
          value={formData.clockOut}
          onChange={(e) =>
            setFormData({ ...formData, clockOut: e.target.value })
          }
          className={`mt-2 block w-full border ${
            errors.clockOut ? "border-red-500" : "border-gray-300"
          } rounded-md px-3 py-2`}
        />
        {errors.clockOut && (
          <p className="text-red-500 text-sm mt-1">{errors.clockOut}</p>
        )}
      </div>

      {/* Break Time */}
      <div>
        <label className="block text-sm font-medium mb-1">Break Time</label>
        <input
          type="text"
          value={formData.breakTime}
          onChange={(e) =>
            setFormData({ ...formData, breakTime: e.target.value })
          }
          placeholder="e.g. 1h 0m"
          className="mt-2 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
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
          Update
        </button>
      </div>
    </form>
  );
}
