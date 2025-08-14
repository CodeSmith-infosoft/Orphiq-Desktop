import { Link, useLocation } from "react-router-dom";
import { useMemo } from "react";
import { BsDash, BsPerson, BsWatch } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaMarker } from "react-icons/fa";
import { BiLeaf } from "react-icons/bi";
import { FcLeave } from "react-icons/fc";
import { RxDashboard } from "react-icons/rx";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { MdOutlineTimeToLeave } from "react-icons/md";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = useMemo(
    () => [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: RxDashboard,
        link: "/dashboard",
      },
      {
        id: "profile",
        label: "My Profile",
        icon: CgProfile,
        link: "/profile",
      },
      {
        id: "employee",
        label: "Employees",
        icon: HiOutlineUserGroup,
        link: "/employees",
      },
      {
        id: "attendance",
        label: "Attendance",
        icon: IoMdCheckmarkCircleOutline,
        badge: 2,
        link: "/attendance",
      },
      {
        id: "overtime",
        label: "Overtime",
        icon: BsWatch,
        link: "/overtime",
      },
      {
        id: "holidays",
        label: "Holidays",
        icon: BiLeaf,
        link: "/holidays",
      },
      {
        id: "leave",
        label: "Leave",
        icon: MdOutlineTimeToLeave,
        badge: 1,
        link: "/leave",
      },
    ],
    []
  );

  // Determine active item based on URL
  const getActiveItem = (path) => {
    const match = menuItems.find((item) => path.startsWith(item.link));
    return match?.id || "";
  };

  const activeItem = getActiveItem(location.pathname);

  return (
    <div className="fixed left-0 top-0 h-full w-25 bg-white shadow-sm border-r border-gray-100 z-50">
      {/* Header */}
      <div className="flex items-center px-8 py-5">
        <img src="/images/logo.png" alt="" />
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-scroll overflow-x-hidden py-5">
        <ul className="space-y-0">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeItem === item.id;
            return (
              <li key={item.id}>
                <Link
                  to={item.link}
                  className={`px-1 w-full py-4 text-sm font-medium transition-colors relative block ${
                    isActive
                      ? "bg-purple-50 text-[#6154a4]"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center w-6 h-6 mb-2">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs text-center">{item.label}</span>
                  </div>
                  {isActive && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-[#6154a4]"></div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
