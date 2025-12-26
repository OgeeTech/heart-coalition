import React from "react";
import { Search, MoreHorizontal } from "lucide-react";

const PatientList = ({ patients, selectedPatientId, onSelectPatient }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-[calc(100vh-140px)] flex flex-col">
    <div className="p-6 flex items-center justify-between">
      <h2 className="text-xl font-bold text-gray-800">Patients</h2>
      <Search className="text-gray-400 cursor-pointer" size={20} />
    </div>
    <div className="overflow-y-auto flex-1 custom-scrollbar">
      {patients.map((patient, index) => (
        <div
          key={index}
          onClick={() => onSelectPatient(patient)}
          className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${
            patient.name === selectedPatientId
              ? "bg-[#D8FCF7] border-l-4 border-[#01F0D0]"
              : "hover:bg-gray-50"
          }`}
        >
          <div className="flex items-center gap-3">
            <img
              src={patient.profile_picture}
              alt={patient.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-gray-800 text-sm">{patient.name}</p>
              <p className="text-xs text-gray-500">
                {patient.gender}, {patient.age}
              </p>
            </div>
          </div>
          <MoreHorizontal className="text-gray-400 rotate-90" size={18} />
        </div>
      ))}
    </div>
  </div>
);

export default PatientList;
