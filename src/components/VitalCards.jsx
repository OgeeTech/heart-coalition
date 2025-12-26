import React from "react";

const VitalCard = ({ color, imgSrc, label, value, status, isLower }) => (
  <div className={`${color} rounded-xl p-4`}>
    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-3">
      <img src={imgSrc} alt={label} className="w-10 h-10" />
    </div>
    <div className="text-gray-600 font-medium">{label}</div>
    <div className="text-3xl font-bold text-gray-800 mt-1">{value}</div>
    <div className="text-sm text-gray-500 mt-2 flex items-center gap-1">
      {isLower && <span className="text-red-500">▼</span>} {status}
    </div>
  </div>
);

const VitalCards = ({ diagnosisHistory }) => {
  const latest = diagnosisHistory?.[0] || {};

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <VitalCard
        color="bg-[#E0F3FA]"
        imgSrc="./img/respiratory-rate.svg"
        label="Respiratory Rate"
        value={`${latest.respiratory_rate?.value} bpm`}
        status={latest.respiratory_rate?.levels}
      />
      <VitalCard
        color="bg-[#FFE6E9]"
        imgSrc="./img/temperature.svg"
        label="Temperature"
        value={`${latest.temperature?.value}°F`}
        status={latest.temperature?.levels}
      />
      <VitalCard
        color="bg-[#FFE6F1]"
        imgSrc="./img/heart-bpm.svg"
        label="Heart Rate"
        value={`${latest.heart_rate?.value} bpm`}
        status={latest.heart_rate?.levels}
        isLower={latest.heart_rate?.levels === "Lower than Average"}
      />
    </div>
  );
};

export default VitalCards;
