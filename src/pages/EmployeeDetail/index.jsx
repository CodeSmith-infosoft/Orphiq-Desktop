import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  User,
  Phone,
  Mail,
  Briefcase,
  CreditCard,
  Calendar,
  Eye,
  EyeOff,
  Edit,
  MapPin,
  Shield,
} from "lucide-react";

const EmployeeDetail = () => {
  const location = useLocation();
  const userData = location.state;

  const [showSalary, setShowSalary] = useState(false);
  const [showAadhar, setShowAadhar] = useState(false);
  const [showPan, setShowPan] = useState(false);

  const toggleVisibility = (field) => {
    if (field === "salary") setShowSalary(!showSalary);
    if (field === "aadhar") setShowAadhar(!showAadhar);
    if (field === "pan") setShowPan(!showPan);
  };

  const formatSensitiveData = (data, show, type = "default") => {
    if (show) return data;
    if (type === "aadhar") return "•••• •••• ••••";
    if (type === "pan") return "••••••••••";
    return "••••••••••";
  };

  return (
    <div className="p-5">
      <div className="">
        {/* Profile Header Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-5">
          <div className="p-8">
            <div className="flex items-start gap-8">
              <div className="relative">
                <img
                  src={userData.profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-2xl object-cover border-4 border-gray-100"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-3xl font-bold text-[#6154a4]">
                    {userData.firstName} {userData.lastName}
                  </h2>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    {userData.status}
                  </span>
                </div>
                <p className="text-xl text-gray-600 mb-1">
                  {userData.position}
                </p>
                <p className="text-gray-500 mb-4">
                  {userData.department} Department
                </p>
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    <span>ID: {userData.employeeId}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Joined 2020</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Personal Information */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#6154a4]" />
                  Personal Information
                </h3>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={userData.firstName}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={userData.lastName}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={userData.phoneNumber}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          value={userData.email}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Position
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={userData.position}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={userData.birthDate}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Annual Salary
                      </label>
                      <div className="flex">
                        <div className="relative flex-1">
                          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            value={formatSensitiveData(
                              userData.salary,
                              showSalary
                            )}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg bg-gray-50 text-gray-900 focus:outline-none"
                            readOnly
                          />
                        </div>
                        <button
                          onClick={() => toggleVisibility("salary")}
                          className="px-4 border border-l-0 border-gray-300 rounded-r-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          {showSalary ? (
                            <EyeOff className="w-5 h-5 text-gray-600" />
                          ) : (
                            <Eye className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sensitive Information */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-600" />
                  Identity Documents
                </h3>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aadhar Card Number
                  </label>
                  <div className="flex">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={formatSensitiveData(
                          userData.aadharNumber,
                          showAadhar,
                          "aadhar"
                        )}
                        className="w-full px-4 py-3 border border-gray-300 rounded-l-lg bg-gray-50 text-gray-900 tracking-wider focus:outline-none"
                        readOnly
                      />
                    </div>
                    <button
                      onClick={() => toggleVisibility("aadhar")}
                      className="px-4 border border-l-0 border-gray-300 rounded-r-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {showAadhar ? (
                        <EyeOff className="w-5 h-5 text-gray-600" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    PAN Card Number
                  </label>
                  <div className="flex">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={formatSensitiveData(
                          userData.panNumber,
                          showPan,
                          "pan"
                        )}
                        className="w-full px-4 py-3 border border-gray-300 rounded-l-lg bg-gray-50 text-gray-900 tracking-wider uppercase focus:outline-none"
                        readOnly
                      />
                    </div>
                    <button
                      onClick={() => toggleVisibility("pan")}
                      className="px-4 border border-l-0 border-gray-300 rounded-r-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      {showPan ? (
                        <EyeOff className="w-5 h-5 text-gray-600" />
                      ) : (
                        <Eye className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium text-yellow-800">
                        Sensitive Information
                      </h4>
                      <p className="text-sm text-yellow-700 mt-1">
                        This information is protected and only visible to
                        authorized personnel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetail;
