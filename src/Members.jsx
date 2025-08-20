import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Members = () => {

    const members =useLoaderData()


    return (
        <div>
            <div className="max-w-6xl mx-auto p-6 mt-6 rounded-2xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold text-center mb-4 text-purple-600">
        CUCC Members List
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm text-left shadow-md rounded-lg">
          <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <tr>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Batch</th>
              <th className="px-4 py-2 border">Section</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Mobile</th>
              <th className="px-4 py-2 border">Field of Interest</th>
              <th className="px-4 py-2 border">Technical Skills</th>
              <th className="px-4 py-2 border">Extra Curricular</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, index) => (
              <tr
                key={index}
                className="hover:bg-purple-50 transition duration-200"
              >
                <td className="px-4 py-2 border">{member.name}</td>
                <td className="px-4 py-2 border">{member.id}</td>
                <td className="px-4 py-2 border">{member.batch}</td>
                <td className="px-4 py-2 border">{member.section}</td>
                <td className="px-4 py-2 border">{member.email}</td>
                <td className="px-4 py-2 border">{member.mobile}</td>
                <td className="px-4 py-2 border">
                  {Array.isArray(member.fieldOfInterest)
                    ? member.fieldOfInterest.join(", ")
                    : member.fieldOfInterest}
                </td>
                <td className="px-4 py-2 border">
                  {Array.isArray(member.technicalSkills)
                    ? member.technicalSkills.join(", ")
                    : member.technicalSkills}
                </td>
                <td className="px-4 py-2 border">
                  {Array.isArray(member.extraCurricular)
                    ? member.extraCurricular.join(", ")
                    : member.extraCurricular}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
        </div>
    );
};

export default Members;