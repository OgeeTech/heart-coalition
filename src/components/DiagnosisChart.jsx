import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const StatRow = ({ color, label, value, level, isHigher, isLower }) => (
  <div className="border-b border-gray-300 pb-4 last:border-0">
    <div className="flex items-center gap-2 mb-1">
      <span
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: color }}
      ></span>
      <span className="font-bold text-gray-600">{label}</span>
    </div>
    <div className="text-2xl font-bold text-gray-800">{value}</div>
    <div className="text-xs text-gray-500 mt-1">
      {(isHigher || !isLower) && isHigher ? "▲" : ""}
      {(isLower || !isHigher) && isLower ? "▼" : ""} {level}
    </div>
  </div>
);

const DiagnosisChart = ({ diagnosisHistory }) => {
  const chartData = useMemo(() => {
    return diagnosisHistory ? diagnosisHistory.slice(0, 6).reverse() : [];
  }, [diagnosisHistory]);

  const data = {
    labels: chartData.map((d) => `${d.month.slice(0, 3)}, ${d.year}`),
    datasets: [
      {
        label: "Systolic",
        data: chartData.map((d) => d.blood_pressure.systolic.value),
        borderColor: "#C26EB4",
        backgroundColor: "#C26EB4",
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#C26EB4",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
      {
        label: "Diastolic",
        data: chartData.map((d) => d.blood_pressure.diastolic.value),
        borderColor: "#7E6CAB",
        backgroundColor: "#7E6CAB",
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#7E6CAB",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: "#f3f4f6" }, ticks: { font: { size: 11 } } },
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
    },
  };

  const latest = diagnosisHistory?.[0] || {};
  const sys = latest.blood_pressure?.systolic || { value: 0, levels: "" };
  const dia = latest.blood_pressure?.diastolic || { value: 0, levels: "" };

  return (
    <div className="bg-[#F4F0FE] rounded-2xl p-6 mb-6 flex flex-col lg:flex-row gap-8">
      {/* Chart Section - Takes up 2/3 of space on large screens */}
      <div className="w-full lg:w-2/3 flex flex-col justify-between">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700 text-lg">Blood Pressure</h3>
          <div className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer hover:bg-black/5 p-1 rounded">
            <span>Last 6 months</span>
            <span className="text-gray-400">▼</span>
          </div>
        </div>

        {/* Relative wrapper with fixed height is CRITICAL for Chart.js responsiveness */}
        <div className="w-full h-64 relative">
          <Line data={data} options={options} />
        </div>
      </div>

      {/* Stats Section - Takes up 1/3 of space */}
      <div className="w-full lg:w-1/3 flex flex-col justify-center gap-4">
        <StatRow
          color="#C26EB4"
          label="Systolic"
          value={sys.value}
          level={sys.levels}
          isHigher={sys.levels === "Higher than Average"}
        />
        <StatRow
          color="#7E6CAB"
          label="Diastolic"
          value={dia.value}
          level={dia.levels}
          isLower={dia.levels === "Lower than Average"}
        />
      </div>
    </div>
  );
};

export default DiagnosisChart;
