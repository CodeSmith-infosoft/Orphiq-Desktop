import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDispatch } from "react-redux";
import {
  breakIn,
  breakOut,
  clockIn,
  clockOut,
} from "@/redux/action/attendance.action";

const STORAGE_KEY = "timeTrackingState";

export default function TimeTrackingApp() {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [totalWorkTime, setTotalWorkTime] = useState(0);
  const [totalBreakTime, setTotalBreakTime] = useState(0);
  const dispatch = useDispatch();

  const [workTimerStart, setWorkTimerStart] = useState(null);
  const [breakTimerStart, setBreakTimerStart] = useState(null);

  // Force update counter
  const [, setTick] = useState(0);
  const lastDisplayedSecond = useRef(null);
  const animationFrameId = useRef(null);

  // requestAnimationFrame tick to update UI every second without setInterval drift
  useEffect(() => {
    if (!isClockedIn) return;

    const tick = () => {
      let elapsed;
      if (isOnBreak) {
        elapsed = getElapsedSeconds(breakTimerStart) + totalBreakTime;
      } else {
        elapsed = getElapsedSeconds(workTimerStart) + totalWorkTime;
      }

      if (lastDisplayedSecond.current !== elapsed) {
        lastDisplayedSecond.current = elapsed;
        setTick((tick) => tick + 1);
      }
      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [
    isClockedIn,
    isOnBreak,
    workTimerStart,
    breakTimerStart,
    totalWorkTime,
    totalBreakTime,
  ]);

  const getElapsedSeconds = (startTime) => {
    if (!startTime) return 0;
    return Math.floor((Date.now() - startTime.getTime()) / 1000);
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  const getCurrentWorkTime = () => {
    if (!isClockedIn || isOnBreak) return totalWorkTime;
    return totalWorkTime + getElapsedSeconds(workTimerStart);
  };

  const getCurrentBreakTime = () => {
    if (!isClockedIn || !isOnBreak) return totalBreakTime;
    return totalBreakTime + getElapsedSeconds(breakTimerStart);
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const {
          totalWorkTime: savedWorkTime = 0,
          totalBreakTime: savedBreakTime = 0,
          isClockedIn: savedClockIn = false,
          isOnBreak: savedOnBreak = false,
          workStartTimestamp,
          breakStartTimestamp,
          date: savedDate,
        } = JSON.parse(saved);

        const todayDate = new Date().toISOString().split("T")[0];

        if (savedDate === todayDate) {
          // ✅ Case 1: Today’s data
          setTotalWorkTime(savedWorkTime);
          setTotalBreakTime(savedBreakTime);
          setIsClockedIn(savedClockIn);
          setIsOnBreak(savedOnBreak);

          if (savedClockIn) {
            if (savedOnBreak && breakStartTimestamp) {
              setBreakTimerStart(new Date(breakStartTimestamp));
            } else if (!savedOnBreak && workStartTimestamp) {
              setWorkTimerStart(new Date(workStartTimestamp));
            }
          }
        } else {
          // 🔄 Case 2: Old date
          if (savedClockIn) {
            // Show running time from yesterday until now
            if (savedOnBreak && breakStartTimestamp) {
              const breakElapsed = Math.floor(
                (Date.now() - breakStartTimestamp) / 1000
              );
              setTotalBreakTime(savedBreakTime + breakElapsed);
              setBreakTimerStart(new Date(breakStartTimestamp));
            } else if (!savedOnBreak && workStartTimestamp) {
              const workElapsed = Math.floor(
                (Date.now() - workStartTimestamp) / 1000
              );
              setTotalWorkTime(savedWorkTime + workElapsed);
              setWorkTimerStart(new Date(workStartTimestamp));
            }
            setIsClockedIn(true);
            setIsOnBreak(savedOnBreak);
          } else {
            // If clocked out yesterday → reset everything
            setTotalWorkTime(0);
            setTotalBreakTime(0);
            setIsClockedIn(false);
            setIsOnBreak(false);
          }

          // After clocking out today → reset data to start fresh
          // But don’t overwrite until user clocks out
        }
      } catch (error) {
        console.error("Error loading saved state:", error);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const todayDate = new Date().toISOString().split("T")[0];
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        totalWorkTime,
        totalBreakTime,
        isClockedIn,
        isOnBreak,
        workStartTimestamp: workTimerStart ? workTimerStart.getTime() : null,
        breakStartTimestamp: breakTimerStart ? breakTimerStart.getTime() : null,
        date: todayDate,
      })
    );
  }, [
    totalWorkTime,
    totalBreakTime,
    isClockedIn,
    isOnBreak,
    workTimerStart,
    breakTimerStart,
    isLoaded,
  ]);

  const handleClockIn = () => {
    const now = new Date();
    const todayDate = now.toISOString().split("T")[0];

    const saved = localStorage.getItem(STORAGE_KEY);
    let shouldReset = false;

    if (saved) {
      try {
        const { date: savedDate } = JSON.parse(saved);
        if (savedDate !== todayDate) {
          shouldReset = true; // New day, start fresh
        }
      } catch (err) {
        console.log(err);
        shouldReset = true;
      }
    } else {
      shouldReset = true; // No saved data, start fresh
    }

    setIsClockedIn(true);
    setIsOnBreak(false);

    if (shouldReset) {
      setTotalWorkTime(0);
      setTotalBreakTime(0);
    }

    setWorkTimerStart(now);
    setBreakTimerStart(null);
    dispatch(clockIn());
  };

  const handleBreakToggle = () => {
    const now = new Date();
    const todayDate = now.toISOString().split("T")[0];
    const saved = localStorage.getItem(STORAGE_KEY);

    let shouldResetWork = false;
    let shouldResetBreak = false;

    if (saved) {
      try {
        const { date: savedDate } = JSON.parse(saved);
        if (savedDate !== todayDate) {
          // New day → reset both timers
          shouldResetWork = true;
          shouldResetBreak = true;
        }
      } catch {
        shouldResetWork = true;
        shouldResetBreak = true;
      }
    }

    if (isOnBreak) {
      // Ending break
      const breakElapsed = getElapsedSeconds(breakTimerStart);
      setTotalBreakTime((prev) =>
        shouldResetBreak ? breakElapsed : prev + breakElapsed
      );
      setBreakTimerStart(null);
      setWorkTimerStart(new Date());
      setIsOnBreak(false);
      dispatch(breakOut());
    } else {
      // Starting break
      const workElapsed = getElapsedSeconds(workTimerStart);
      setTotalWorkTime((prev) =>
        shouldResetWork ? workElapsed : prev + workElapsed
      );
      setWorkTimerStart(null);
      setBreakTimerStart(new Date());
      setIsOnBreak(true);
      dispatch(breakIn());
    }
  };

  const handleClockOut = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isOnBreak) {
      const breakElapsed = getElapsedSeconds(breakTimerStart);
      setTotalBreakTime((prev) => prev + breakElapsed);
      setBreakTimerStart(null);
    } else {
      const workElapsed = getElapsedSeconds(workTimerStart);
      setTotalWorkTime((prev) => prev + workElapsed);
      setWorkTimerStart(null);
    }
    const { date: savedDate } = JSON.parse(saved);

    const todayDate = new Date().toISOString().split("T")[0];
    if (savedDate !== todayDate) {
      setTotalWorkTime(0);
      setTotalBreakTime(0);
    }
    setIsClockedIn(false);
    setIsOnBreak(false);
    dispatch(clockOut());
  };

  // Calendar data and functions
  const today = new Date();
  const year = today.getFullYear();
  const monthIndex = today.getMonth();
  const monthName = today.toLocaleString("default", { month: "short" });
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const startDay = new Date(year, monthIndex, 1).getDay();
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();

  const attendanceData = {
    1: "present",
    2: "holiday",
    4: "absent",
    6: "present",
    7: "present",
    15: "leave",
    20: "remote",
    22: "missing",
  };

  const getAttendanceColor = (status) => {
    switch (status) {
      case "present":
        return "bg-green-500";
      case "holiday":
        return "bg-blue-500";
      case "absent":
        return "bg-red-500";
      case "leave":
        return "bg-purple-500";
      case "remote":
        return "bg-orange-500";
      case "missing":
        return "bg-amber-700";
      default:
        return "bg-gray-200";
    }
  };

  const renderCalendar = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const calendar = [];

    calendar.push(
      <div key="header" className="grid grid-cols-7 gap-1 mb-2">
        {days.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-600 py-2"
          >
            {day}
          </div>
        ))}
      </div>
    );

    const totalCells = 42;
    const cells = [];

    for (let i = 0; i < totalCells; i++) {
      let displayDay;
      let isCurrentMonth = false;
      let attendanceStatus;

      if (i < startDay) {
        displayDay = prevMonthDays - startDay + i + 1;
      } else if (i < startDay + daysInMonth) {
        displayDay = i - startDay + 1;
        isCurrentMonth = true;
        attendanceStatus = attendanceData[displayDay];
      } else {
        displayDay = i - (startDay + daysInMonth) + 1;
      }

      cells.push(
        <div
          key={i}
          className="aspect-square flex items-center justify-center relative"
        >
          <span
            className={`text-sm ${
              isCurrentMonth
                ? attendanceStatus
                  ? "font-medium"
                  : ""
                : "text-gray-300"
            }`}
          >
            {displayDay}
          </span>
          {isCurrentMonth && attendanceStatus && (
            <div
              className={`absolute bottom-1 w-2 h-2 rounded-full ${getAttendanceColor(
                attendanceStatus
              )}`}
            />
          )}
        </div>
      );
    }

    calendar.push(
      <div key="grid" className="grid grid-cols-7 gap-1">
        {cells}
      </div>
    );

    return calendar;
  };

  return (
    <div className="max-w-[450px] w-full ">
      <div className="max-w-md mx-auto space-y-6">
        <Card>
          <CardContent className="px-0 text-center space-y-10">
            <div>
              <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                <span className="text-white font-bold text-xl">VP</span>
              </div>
              <h2 className="text-lg font-semibold text-gray-900">
                Vinayak Pawar
              </h2>
              <p className="text-sm text-gray-600">
                Business Development Manager
              </p>
            </div>

            {/* Timing Section */}
            <div>
              <div className="relative pl-4 mb-4 overflow-hidden">
                <h3 className="text-lg text-left font-semibold">My Timing</h3>
                <div className="w-[10px] absolute top-0 h-full bg-[#775DA6] rounded-[3px] -left-1" />
              </div>
              <div className="px-6">
                <div className="grid grid-cols-2 border-2 p-2 mb-6">
                  <div className="text-center border-r-2">
                    <p className="text-sm text-green-800 mb-1">Current Time</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {formatTime(getCurrentWorkTime())}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-[#f16468] mb-1">Break Time</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {formatTime(getCurrentBreakTime())}
                    </p>
                  </div>
                </div>

                {!isClockedIn ? (
                  <Button
                    className="bg-green-800 hover:bg-green-900  cursor-pointer text-white w-full"
                    onClick={handleClockIn}
                  >
                    CLOCK IN
                  </Button>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="border-[#f16468] cursor-pointer !text-[#f16468] hover:bg-red-50 bg-transparent"
                      onClick={handleBreakToggle}
                    >
                      {isOnBreak ? "END BREAK" : "BREAK"}
                    </Button>
                    <Button
                      className="bg-[#f16468] cursor-pointer hover:bg-[#f16468] text-white"
                      onClick={handleClockOut}
                    >
                      CLOCK OUT
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Calendar */}
            <div>
              <div className="relative pl-4 mb-4 overflow-hidden">
                <h3 className="text-lg text-left font-semibold">
                  Attendance - {monthName} {year}
                </h3>
                <div className="w-[10px] absolute top-0 h-full bg-[#775DA6] rounded-[3px] -left-1" />
              </div>
              <div className="px-6">{renderCalendar()}</div>

              <div className="mt-6 px-6 space-y-2">
                <div className="flex flex-wrap gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Present</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Holiday</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Absent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span>Leave</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-700 rounded-full"></div>
                    <span>Missing Clock Out</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-red-500"></div>
                    <span>Late In</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-orange-500"></div>
                    <span>Early Out</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
