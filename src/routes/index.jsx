import Login from "@/pages/Login";
import Dashboard from "../pages/Dashboard";
import Profile from "@/pages/Profile";
import Employees from "@/pages/Employees";
import EmployeeDetail from "@/pages/EmployeeDetail";
import Holidays from "@/pages/Holidays";
import Leave from "@/pages/Leave";
import Attendance from "@/pages/Attendance";

export const ROUTES = [
  { path: "/dashboard", exact: true, component: <Dashboard /> },
  { path: "/profile", exact: true, component: <Profile /> },
  { path: "/employees", exact: true, component: <Employees /> },
  { path: "/employees/:id", exact: true, component: <EmployeeDetail /> },
  { path: "/holidays", exact: true, component: <Holidays /> },
  { path: "/leave", exact: true, component: <Leave /> },
  { path: "/attendance", exact: true, component: <Attendance /> },
];

export const PUBLIC_ROUTES = [{ path: "/", exact: true, component: <Login /> }];
