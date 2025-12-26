import React from "react";
import { Calendar, Phone, ShieldCheck, Download } from "lucide-react";

const ProfileRow = ({ icon: Icon, customIcon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="bg-gray-100 p-3 rounded-full">
      {Icon ? <Icon size={20} className="text-gray-600" /> : customIcon}
    </div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-bold text-gray-700">{value}</p>
    </div>
  </div>
);

const LabResults = ({ results }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Lab Results</h3>
    <div className="flex flex-col gap-2 h-64 overflow-y-auto custom-scrollbar pr-2">
      {results &&
        results.map((result, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded transition-colors group cursor-pointer"
          >
            <span className="text-gray-700 text-sm">{result}</span>
            <Download
              size={18}
              className="text-gray-600 group-hover:text-black"
            />
          </div>
        ))}
    </div>
  </div>
);

const PatientProfile = ({ patient }) => (
  <div className="flex flex-col gap-6">
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className="w-48 h-48 rounded-full object-cover mb-6"
      />
      <h2 className="text-2xl font-bold text-gray-800">{patient.name}</h2>

      <div className="w-full mt-8 flex flex-col gap-6 text-left">
        <ProfileRow
          icon={Calendar}
          label="Date Of Birth"
          value={patient.date_of_birth}
        />
        <ProfileRow
          icon={null}
          customIcon={
            patient.gender === "Female" ? (
              <span className="text-gray-600 font-bold text-lg">♀</span>
            ) : (
              <span className="text-gray-600 font-bold text-lg">♂</span>
            )
          }
          label="Gender"
          value={patient.gender}
        />
        <ProfileRow
          icon={Phone}
          label="Contact Info."
          value={patient.phone_number}
        />
        <ProfileRow
          icon={Phone}
          label="Emergency Contacts"
          value={patient.emergency_contact}
        />
        <ProfileRow
          icon={ShieldCheck}
          label="Insurance Provider"
          value={patient.insurance_type}
        />
      </div>

      <button className="mt-8 bg-[#01F0D0] hover:bg-[#00dcc0] text-gray-900 font-bold py-3 px-10 rounded-full transition-colors">
        Show All Information
      </button>
    </div>
    <LabResults results={patient.lab_results} />
  </div>
);

export default PatientProfile;
