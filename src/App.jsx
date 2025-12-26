import React, { useState, useEffect } from "react";
import "./App.css";
import usePatientData from "./hooks/usePatientData";
import Header from "./components/Header";
import PatientList from "./components/PatientList";
import DiagnosisChart from "./components/DiagnosisChart";
import VitalCards from "./components/VitalCards";
import DiagnosticList from "./components/DiagnosticList";
import PatientProfile from "./components/PatientProfile";

const App = () => {
  const { patients, loading, error } = usePatientData();
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Auto-select Jessica Taylor or first patient when data loads
  useEffect(() => {
    if (patients.length > 0 && !selectedPatient) {
      const jessica = patients.find((p) => p.name === "Jessica Taylor");
      setSelectedPatient(jessica || patients[0]);
    }
  }, [patients, selectedPatient]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#01F0D0]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F8] font-sans pb-8">
      <Header />

      <main className="max-w-[1600px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <PatientList
            patients={patients}
            selectedPatientId={selectedPatient?.name}
            onSelectPatient={setSelectedPatient}
          />
        </div>

        <div className="lg:col-span-2 flex flex-col">
          {selectedPatient && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-8">
                Diagnosis History
              </h2>
              <DiagnosisChart
                diagnosisHistory={selectedPatient.diagnosis_history}
              />
              <VitalCards
                diagnosisHistory={selectedPatient.diagnosis_history}
              />
            </div>
          )}

          {selectedPatient && (
            <DiagnosticList list={selectedPatient.diagnostic_list} />
          )}
        </div>

        <div className="lg:col-span-1">
          {selectedPatient && <PatientProfile patient={selectedPatient} />}
        </div>
      </main>
    </div>
  );
};

export default App;
