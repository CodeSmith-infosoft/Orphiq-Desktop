import { useEffect, useState } from "react";
import DynamicTable from "@/components/common/DynamicTable";
import { BiPlus, BiEdit, BiTrash, BiShow, BiHide } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  authGetUser,
  authRegister,
  authUser,
} from "@/redux/action/auth.action";

export default function Employees() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const { users, isLoading, isError } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(authGetUser());
  }, [dispatch]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const emptyForm = {
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    position: "",
    department: "",
    salary: "",
    aadharNumber: "",
    panNumber: "",
    birthDate: "",
    joiningDate: "",
    profileImage: "",
    employeeId: "",
    password: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [formErrors, setFormErrors] = useState({});

  const handleOpenModal = (data = null) => {
    setEditData(data);
    setFormData(data || emptyForm);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData(emptyForm);
    setEditData(null);
    setFormErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach((key) => {
      if (!formData[key]?.toString().trim()) {
        errors[key] = "This field is required";
      }
    });

    // Special format checks
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Enter a valid email";
    }
    if (
      formData.phoneNumber &&
      !/^\+?[0-9\s-]{7,15}$/.test(formData.phoneNumber)
    ) {
      errors.phoneNumber = "Enter a valid phone number";
    }
    if (formData.salary && isNaN(formData.salary)) {
      errors.salary = "Enter a valid salary";
    }
    if (formData.password && formData.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    if (editData) {
      dispatch(authUser({ ...formData, id: editData.id }))
        .then((res) => {
          if (res.payload.success) {
            handleCloseModal();
          } else {
            setFormErrors({ general: "Update failed" });
          }
        })
        .catch(() => {
          setFormErrors({ general: "An error occurred while updating" });
        });
    } else {
      dispatch(authRegister(formData))
        .then((res) => {
          if (res.payload.success) {
            handleCloseModal();
          } else {
            setFormErrors({ general: "Registration failed" });
          }
        })
        .catch(() => {
          setFormErrors({ general: "An error occurred during registration" });
        });
    }
  };

  const teamColumns = [
    {
      key: "profileImage",
      label: "Member",
      type: "image",
      showText: "firstName",
    },
    { key: "position", label: "Role", type: "text" },
    {
      key: "status",
      label: "Status",
      type: "badge",
      colorMap: {
        Active: "bg-green-100 text-green-800",
        Inactive: "bg-red-100 text-red-800",
      },
    },
    { key: "joiningDate", label: "Join Date", type: "date" },
    { key: "phoneNumber", label: "Mobile No.", type: "text" },
    { key: "email", label: "Email", type: "text" },
    {
      key: "actions",
      label: "Actions",
      type: "actions",
      actions: [
        {
          label: "View",
          icon: <BiShow className="text-blue-600" />,
          onClick: (row) => navigate(`/employees/${row.id}`, { state: row }),
        },
        {
          label: "Edit",
          icon: <BiEdit className="text-green-600" />,
          onClick: (row) => handleOpenModal(row),
        },
        {
          label: "Delete",
          icon: <BiTrash className="text-red-600" />,
        },
      ],
    },
  ];

  const renderInput = (label, name, type = "text") => (
    <div>
      <label className="block font-medium mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        className={`border p-2 rounded w-full ${
          formErrors[name] ? "border-red-500" : "border-gray-300"
        }`}
      />
      {formErrors[name] && (
        <p className="text-red-500 text-sm mt-1">{formErrors[name]}</p>
      )}
    </div>
  );

  const renderPasswordInput = (label, name) => (
    <div>
      <label className="block font-medium mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className={`border p-2 rounded w-full pr-10 ${
            formErrors[name] ? "border-red-500" : "border-gray-300"
          }`}
        />
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? (
            <BiHide className="w-5 h-5" />
          ) : (
            <BiShow className="w-5 h-5" />
          )}
        </button>
      </div>
      {formErrors[name] && (
        <p className="text-red-500 text-sm mt-1">{formErrors[name]}</p>
      )}
    </div>
  );

  console.log(users)

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching users</p>;

  return (
    <div className="p-5">
      <div className="flex justify-end mb-5">
        <button
          className="bg-[#6154a4] cursor-pointer flex items-center text-white py-3 px-8 rounded-full"
          onClick={() => handleOpenModal()}
        >
          <BiPlus className="me-2 stroke-2" /> Add New Employee
        </button>
      </div>

      <DynamicTable
        data={users?.user}
        columns={teamColumns}
        title="Employees"
        className="text-sm"
        itemsPerPage={10}
        showSearch={true}
        showPagination={true}
      />

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-9999"
          onClick={handleCloseModal}
        >
          <div
            className="relative bg-white p-6 rounded-lg shadow-lg z-10 max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">
              {editData ? "Edit Employee" : "Add Employee"}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {renderInput("First Name", "firstName")}
              {renderInput("Last Name", "lastName")}
              {renderInput("Email", "email", "email")}
              {renderInput("Phone Number", "phoneNumber")}
              {renderInput("Position", "position")}
              {renderInput("Department", "department")}
              {renderInput("Salary", "salary", "number")}
              {renderInput("Aadhar Number", "aadharNumber")}
              {renderInput("PAN Number", "panNumber")}
              {renderPasswordInput("Password", "password")}
              {renderInput("Birth Date", "birthDate", "date")}
              {renderInput("Join Date", "joiningDate", "date")}

              {/* Status */}
              <div>
                <label className="block font-medium mb-1">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={`border p-2 rounded w-full ${
                    formErrors.status ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
                {formErrors.status && (
                  <p className="text-red-500 text-sm mt-1">
                    {formErrors.status}
                  </p>
                )}
              </div>

              {/* Profile Image */}
              <div className="col-span-1">
                <label className="block font-medium mb-1">
                  Profile Image <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setFormData((prev) => ({
                          ...prev,
                          profileImage: reader.result,
                        }));
                        setFormErrors((prev) => ({
                          ...prev,
                          profileImage: "",
                        }));
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className={`border p-2 rounded w-full ${
                    formErrors.profileImage
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                {formErrors.profileImage && (
                  <p className="text-red-500 text-sm mt-1">
                    {formErrors.profileImage}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                className="px-6 py-2 cursor-pointer border rounded-full"
                onClick={handleCloseModal}
              >
                Cancel
              </button>
              <button
                className="bg-[#6154a4] cursor-pointer text-white px-6 py-2 rounded-full"
                onClick={handleSave}
              >
                {editData ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
