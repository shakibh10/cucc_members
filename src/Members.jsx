import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const Members = () => {
  const initialMembers = useLoaderData();
  const [members, setMembers] = useState(initialMembers || []);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchId, setSearchId] = useState("");

  // Fetch members
  const fetchMembers = async () => {
    try {
      const res = await fetch("http://localhost:5000/members");
      const data = await res.json();
      setMembers(data);
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to fetch members", "error");
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Delete
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await fetch(`http://localhost:5000/members/${id}`, {
          method: "DELETE",
        });
        Swal.fire("Deleted!", "Member has been deleted.", "success");
        fetchMembers();
      } catch (err) {
        console.error(err);
        Swal.fire("Error", "Failed to delete member", "error");
      }
    }
  };

  // Edit
  const handleEdit = (member) => {
    setSelectedMember(member);
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedMember((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:5000/members/${selectedMember._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedMember),
      });
      Swal.fire("Updated!", "Member information updated.", "success");
      setShowModal(false);
      setSelectedMember(null);
      fetchMembers();
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update member", "error");
    }
  };

  // Filtered members based on search
  const filteredMembers = members.filter((member) =>
    member.id.toLowerCase().includes(searchId.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-gray-100 p-6">
      <div className="max-w-full mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
          CUCC Members List
        </h2>

        {/* Search bar */}
        <div className="flex justify-end mb-4">
          <input
            type="text"
            placeholder="Search by ID..."
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 w-60"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200 text-sm text-left">
            <thead className="bg-gradient-to-r from-purple-500 to-purple-700 text-white sticky top-0">
              <tr>
                {[
                  "Name",
                  "ID",
                  "Batch",
                  "Section",
                  "Year/Semester",
                  "DOB",
                  "Gender",
                  "Shift",
                  "Blood Group",
                  "Religion",
                  "Mobile",
                  "Email",
                  "WhatsApp",
                  "Present Address",
                  "Permanent Address",
                  "Emergency Contact",
                  "Field of Interest",
                  "Technical Skills",
                  "Extra Curricular",
                  "Actions",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-4 py-2 border font-medium text-center"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr
                    key={member._id}
                    className="hover:bg-purple-50 transition duration-200"
                  >
                    <td className="px-4 py-2 border">{member.name}</td>
                    <td className="px-4 py-2 border">{member.id}</td>
                    <td className="px-4 py-2 border">{member.batch}</td>
                    <td className="px-4 py-2 border">{member.section}</td>
                    <td className="px-4 py-2 border">{member.yearSemester}</td>
                    <td className="px-4 py-2 border">{member.dateOfBirth}</td>
                    <td className="px-4 py-2 border">{member.gender}</td>
                    <td className="px-4 py-2 border">{member.shift}</td>
                    <td className="px-4 py-2 border">{member.bloodGroup}</td>
                    <td className="px-4 py-2 border">{member.religion}</td>
                    <td className="px-4 py-2 border">{member.mobile}</td>
                    <td className="px-4 py-2 border">{member.email}</td>
                    <td className="px-4 py-2 border">{member.whatsapp}</td>
                    <td className="px-4 py-2 border">{member.presentAddress}</td>
                    <td className="px-4 py-2 border">{member.permanentAddress}</td>
                    <td className="px-4 py-2 border">{member.emergencyContact}</td>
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
                    <td className="px-4 py-2 border flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(member)}
                        className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(member._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={20}
                    className="text-center py-4 text-gray-500 font-medium"
                  >
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedMember && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white p-6 rounded-xl w-full max-w-3xl overflow-y-auto max-h-[90vh] shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-purple-700">
              Update Member
            </h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              {[
                "name",
                "id",
                "batch",
                "section",
                "yearSemester",
                "dateOfBirth",
                "gender",
                "shift",
                "bloodGroup",
                "religion",
                "mobile",
                "whatsapp",
                "presentAddress",
                "permanentAddress",
                "emergencyContact",
                "email",
              ].map((field) => (
                <input
                  key={field}
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={selectedMember[field] || ""}
                  onChange={handleChange}
                  placeholder={field}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"
                />
              ))}

              {["fieldOfInterest", "technicalSkills", "extraCurricular"].map(
                (field) => (
                  <input
                    key={field}
                    type="text"
                    name={field}
                    value={
                      Array.isArray(selectedMember[field])
                        ? selectedMember[field].join(", ")
                        : selectedMember[field] || ""
                    }
                    onChange={(e) =>
                      setSelectedMember((prev) => ({
                        ...prev,
                        [field]: e.target.value
                          .split(",")
                          .map((i) => i.trim()),
                      }))
                    }
                    placeholder={field + " (comma separated)"}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-400"
                  />
                )
              )}

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
