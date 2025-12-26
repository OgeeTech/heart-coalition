import React from "react";

const DiagnosticList = ({ list }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
    <h3 className="text-2xl font-bold text-gray-800 mb-6">Diagnostic List</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#F6F7F8] rounded-full">
            <th className="py-4 px-6 rounded-l-full font-bold text-gray-700 text-sm">
              Problem/Diagnosis
            </th>
            <th className="py-4 px-6 font-bold text-gray-700 text-sm">
              Description
            </th>
            <th className="py-4 px-6 rounded-r-full font-bold text-gray-700 text-sm">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, idx) => (
            <tr
              key={idx}
              className="border-b border-gray-50 last:border-none hover:bg-gray-50"
            >
              <td className="py-4 px-6 text-gray-700 font-medium text-sm">
                {item.name}
              </td>
              <td className="py-4 px-6 text-gray-500 text-sm">
                {item.description}
              </td>
              <td className="py-4 px-6 text-gray-700 text-sm">{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default DiagnosticList;
