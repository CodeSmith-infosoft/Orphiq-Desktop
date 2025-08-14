import React from "react";
import TimeTrackingApp from "../../components/dashboard/TimeTrackingApp";
import BarChart from "@/components/dashboard/BarChart";
import { Bell, ChevronRight } from "lucide-react";
import Holiday from "@/components/dashboard/Holiday";
import { BiInfoCircle } from "react-icons/bi";

const Dashboard = () => {
  return (
    <>
      <div className="flex p-5 gap-5">
        <div className="w-full max-h-h overflow-y-auto show-bar pe-5">
          <div className="grid grid-cols-4 gap-5">
            <div className="col-span-2">
              <div className="bg-white h-full rounded-lg shadow-sm">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-800">
                      Notice Board (2)
                    </h2>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  <div className="space-y-4">
                    <div className="border-l-4 border-orange-400 pl-4">
                      <div className="flex items-start gap-3">
                        <Bell className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-medium text-gray-800 mb-1">
                            Sick Leave Policy Update
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            New Sick Leave Policy Effective from 01.04.2024.
                          </p>
                          <p className="text-sm text-gray-600">
                            Reading confirmation required compulsory
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <div className="w-4 h-4 bg-orange-500 rounded-full flex-shrink-0"></div>
                            <span className="text-xs text-gray-500">
                              Vinayak Pawar
                            </span>
                            <span className="text-xs text-gray-400">
                              Fri 17 May, 2024
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-1 space-y-5">
              {/* My Attendance */}
              <div className="bg-white rounded-lg shadow p-5">
                <h2 className="text-lg mb-4 font-semibold text-gray-800">
                  My Attendance
                </h2>

                <div className="flex flex-nowrap overflow-x-auto show-bar divide-x pb-5 divide-gray-300 text-center">
                  {/* Present */}
                  <div className="px-6 min-w-[120px]">
                    <span className="block text-gray-500 text-sm">Present</span>
                    <span className="text-lg font-bold">10</span>
                  </div>

                  {/* Absent */}
                  <div className="px-6 min-w-[120px]">
                    <span className="block text-gray-500 text-sm">Absent</span>
                    <span className="text-lg font-semibold">-</span>
                  </div>

                  {/* Late Coming */}
                  <div className="px-6 min-w-[150px]">
                    <span className="block text-gray-500 text-sm">
                      Late Coming
                    </span>
                    <span className="text-lg font-semibold">-</span>
                  </div>
                </div>
              </div>

              {/* My Leave */}
              <div className="bg-white  rounded-lg shadow p-5">
                <h2 className="text-lg mb-4 font-semibold text-gray-800">
                  My Leave
                </h2>

                <div className="flex flex-nowrap overflow-x-auto show-bar divide-x pb-5 divide-gray-300 text-center">
                  {/* PL Section */}
                  <div className="px-4 min-w-[200px]">
                    <h3 className="font-semibold mb-2">PL</h3>
                    <div className="grid grid-cols-2 divide-x divide-gray-300">
                      <div>
                        <span className="block text-gray-500 text-xs">
                          Balance
                        </span>
                        <span className="text-base font-semibold">4</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          Booked
                          <BiInfoCircle className="w-3 h-3 text-gray-400" />
                        </span>
                        <span className="text-base font-semibold">2</span>
                      </div>
                    </div>
                  </div>

                  {/* SL Section */}
                  <div className="px-4 min-w-[200px]">
                    <h3 className="font-semibold mb-2">SL</h3>
                    <div className="grid grid-cols-2 divide-x divide-gray-300">
                      <div>
                        <span className="block text-gray-500 text-xs">
                          Balance
                        </span>
                        <span className="text-base font-semibold">15</span>
                      </div>
                      <div>
                        <span className="block text-gray-500 text-xs">
                          Booked
                        </span>
                        <span className="text-base font-semibold">-</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-1">
              <Holiday />
            </div>
            <div className="col-span-4">
              <BarChart />
            </div>
          </div>
        </div>
        <div className="max-h-h overflow-y-auto">
          <TimeTrackingApp />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
