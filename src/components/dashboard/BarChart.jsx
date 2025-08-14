import { useEffect, useRef } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, BarController } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, BarController);

const BarChart = () => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const today = new Date();
  const year = today.getFullYear();
  const monthName = today.toLocaleString("default", { month: "short" });
  const todayDate = today.getDate();

  // Example segmented timelog data
  // Each entry can have hours for beforeBreak, break, afterBreak
  const timelineData = [
    { day: 1, beforeBreak: 4, break: 1, afterBreak: 3 },
    { day: 2, beforeBreak: 3, break: 1, afterBreak: 5 },
    { day: 3, beforeBreak: 4, break: 1, afterBreak: 4 },
    { day: 4, beforeBreak: 0, break: 0, afterBreak: 0, missing: true },
    { day: 5, beforeBreak: 5, break: 1, afterBreak: 2 },
    { day: 6, beforeBreak: 4, break: 1, afterBreak: 3 },
    { day: 7, beforeBreak: 0, break: 0, afterBreak: 0, weekend: true },
    { day: 8, beforeBreak: 2, break: 1, afterBreak: 0, missing: true },
    { day: 9, beforeBreak: 4, break: 1, afterBreak: 2 },
    { day: 10, beforeBreak: 0, break: 0, afterBreak: 0, weekend: true },
    { day: 11, beforeBreak: 1, break: 0, afterBreak: 1, missing: true },
    { day: 12, beforeBreak: 5, break: 1, afterBreak: 3 },
  ];

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext("2d");

      // Filter only days till today
      const filteredData = timelineData.filter(d => d.day <= todayDate);

      // Labels = days
      const labels = filteredData.map(d => d.day);

      // Stacked datasets
      const beforeBreakData = filteredData.map(d => d.weekend || d.missing ? 0 : d.beforeBreak || 0);
      const breakData = filteredData.map(d => d.weekend || d.missing ? 0 : d.break || 0);
      const afterBreakData = filteredData.map(d => d.weekend || d.missing ? 0 : d.afterBreak || 0);
      const missingData = filteredData.map(d => d.missing ? 8 : 0); // assume full day missing = 8 hrs

      chartInstance.current = new ChartJS(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Before Break",
              data: beforeBreakData,
              backgroundColor: "#6154a4", // green
              stack: "work",
              barPercentage: 0.6,
            },
            {
              label: "Break",
              data: breakData,
              backgroundColor: "#4E8CA9", // orange
              stack: "work",
              barPercentage: 0.6,
              borderRadius: 6
            },
            {
              label: "After Break",
              data: afterBreakData,
              backgroundColor: "#51c4cc", // blue
              stack: "work",
              barPercentage: 0.6,
              borderRadius: 6
            },
            {
              label: "Missing",
              data: missingData,
              backgroundColor: "#f16468", // red
              stack: "work",
              barPercentage: 0.6,
              borderRadius: 6
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              enabled: true,
              backgroundColor: "rgba(0,0,0,0.8)",
              titleColor: "#fff",
              bodyColor: "#fff",
              displayColors: true,
            },
          },
          scales: {
            x: {
              stacked: true,
              grid: { display: false },
              ticks: { color: "#6B7280", font: { size: 12 } },
            },
            y: {
              stacked: true,
              beginAtZero: true,
              max: 10,
              grid: { color: "#F3F4F6", drawBorder: false },
              ticks: { color: "#6B7280", font: { size: 12 }, stepSize: 2 },
            },
          },
          layout: { padding: { top: 10, bottom: 10 } },
        },
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [todayDate]);

  return (
    <div className="bg-[#f5f5f5]">
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              My Timelogs - {monthName} {year}
            </h2>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#6154a4] rounded-full"></div>
              <span className="text-gray-600">Before Break</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#4E8CA9] rounded-full"></div>
              <span className="text-gray-600">Break</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#51c4cc] rounded-full"></div>
              <span className="text-gray-600">After Break</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#f16468] rounded-full"></div>
              <span className="text-gray-600">Missing</span>
            </div>
          </div>

          {/* Chart */}
          <div className="h-80">
            <canvas ref={chartRef} className="w-full h-full"></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarChart;
