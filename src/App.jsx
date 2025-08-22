import './App.css';
import Swal from "sweetalert2";
import React, { useEffect, useState } from "react";

// Initial state for easy reset
const initialFormData = {
  name: "",
  id: "",
  batch: "",
  section: "",
  yearSemester: "",
  dateOfBirth: "",
  gender: "",
  shift: "",
  bloodGroup: "",
  religion: "",
  mobile: "",
  whatsapp: "",
  presentAddress: "",
  permanentAddress: "",
  emergencyContact: "",
  email: "",
  fieldOfInterest: [],
  technicalSkills: [],
  extraCurricular: [],
};

function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [otherField, setOtherField] = useState("");
  const [otherSkill, setOtherSkill] = useState("");
  const [otherActivity, setOtherActivity] = useState("");

  const [showOtherField, setShowOtherField] = useState(false);
  const [showOtherSkill, setShowOtherSkill] = useState(false);
  const [showOtherActivity, setShowOtherActivity] = useState(false);

  useEffect(() => {
    document.body.className =
      "bg-gradient-to-r from-blue-100 via-pink-100 to-purple-100 min-h-screen";
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckbox = (e, field) => {
    const { value, checked } = e.target;

    setFormData((prev) => {
      const updated = checked
        ? [...prev[field], value]
        : prev[field].filter((v) => v !== value);
      return { ...prev, [field]: updated };
    });

    if (field === "fieldOfInterest" && value === "Others") {
      setShowOtherField(checked);
      if (!checked) setOtherField("");
    }
    if (field === "technicalSkills" && value === "Others") {
      setShowOtherSkill(checked);
      if (!checked) setOtherSkill("");
    }
    if (field === "extraCurricular" && value === "Others") {
      setShowOtherActivity(checked);
      if (!checked) setOtherActivity("");
    }
  };

  const handleOtherInput = (e, field) => {
    const { value } = e.target;
    if (field === "fieldOfInterest") setOtherField(value);
    if (field === "technicalSkills") setOtherSkill(value);
    if (field === "extraCurricular") setOtherActivity(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalData = {
      ...formData,
      fieldOfInterest: formData.fieldOfInterest.map((item) =>
        item === "Others" && otherField ? otherField : item
      ),
      technicalSkills: formData.technicalSkills.map((item) =>
        item === "Others" && otherSkill ? otherSkill : item
      ),
      extraCurricular: formData.extraCurricular.map((item) =>
        item === "Others" && otherActivity ? otherActivity : item
      ),
    };

    try {
      const res = await fetch("http://localhost:5000/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Success 🎉",
          text: "Form submitted successfully!",
          confirmButtonColor: "#3085d6",
        });

        // Reset form state
        setFormData(initialFormData);
        setOtherField("");
        setOtherSkill("");
        setOtherActivity("");
        setShowOtherField(false);
        setShowOtherSkill(false);
        setShowOtherActivity(false);

        // Reset native form elements (optional)
        e.target.reset();
      } else {
        const errorData = await res.json();
        if (errorData.error === "This ID is already registered") {
          Swal.fire({
            icon: "error",
            title: "Duplicate Entry ❌",
            text: "This ID has already been used. You cannot submit again.",
            confirmButtonColor: "#d33",
          });
        } else {
          Swal.fire({
            icon: "warning",
            title: "Failed ⚠️",
            text: "Failed to submit form.",
          });
        }
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Server Error 💥",
        text: "Something went wrong. Please try again later.",
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 mt-6 sm:mt-10 rounded-2xl shadow-2xl bg-white/80 backdrop-blur-lg border border-purple-300">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6 drop-shadow">
        CITY UNIVERSITY COMPUTER CLUB (CUCC)
        <br />
        <span className="text-lg sm:text-xl">Membership Form</span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg shadow">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              { name: "name", placeholder: "Name" },
              { name: "id", placeholder: "ID" },
              { name: "batch", placeholder: "Batch" },
              { name: "section", placeholder: "Section" },
              { name: "yearSemester", placeholder: "Year/Semester" },
            ].map((field) => (
              <input
                key={field.name}
                type="text"
                name={field.name}
                required
                placeholder={field.placeholder}
                className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
                onChange={handleChange}
              />
            ))}

            <input
              type={formData.dateOfBirth ? "date" : "text"}
              name="dateOfBirth"
              required
              value={formData.dateOfBirth}
              placeholder="Date of Birth"
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => {
                if (!formData.dateOfBirth) e.target.type = "text";
              }}
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />

            <select
              name="gender"
              required
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
              defaultValue=""
            >
              <option value="" disabled hidden>Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <select
              name="shift"
              required
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
              defaultValue=""
            >
              <option value="" disabled hidden>Select Shift</option>
              <option value="Day">Day</option>
              <option value="Evening">Evening</option>
            </select>

            <input
              type="text"
              required
              name="bloodGroup"
              placeholder="Blood Group"
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
            <input
              type="text"
              name="religion"
              required
              placeholder="Religion"
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg shadow">
            Contact Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              { name: "mobile", placeholder: "Mobile No" },
              { name: "whatsapp", placeholder: "WhatsApp No" },
            ].map((field) => (
              <input
                key={field.name}
                type="text"
                name={field.name}
                placeholder={field.placeholder}
                className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
                onChange={handleChange}
              />
            ))}
            <input
              type="text"
              name="presentAddress"
              placeholder="Present Address"
              className="p-2 border rounded-md col-span-1 sm:col-span-2 focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
            <input
              type="text"
              name="permanentAddress"
              placeholder="Permanent Address"
              className="p-2 border rounded-md col-span-1 sm:col-span-2 focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
            <input
              type="text"
              name="emergencyContact"
              placeholder="Emergency Contact No"
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="E-Mail"
              className="p-2 border rounded-md focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Field of Interest */}
        <div>
          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg shadow">
            Field of Interest
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {["Programming", "Cyber Security", "Robotics/IoT", "Web Development", "Others"].map(
              (item) => (
                <label key={item} className="flex items-center gap-2 p-2 rounded hover:bg-purple-50">
                  <input
                    type="checkbox"
                    value={item}
                    onChange={(e) => handleCheckbox(e, "fieldOfInterest")}
                  />
                  {item}
                </label>
              )
            )}
          </div>
          {showOtherField && (
            <input
              type="text"
              placeholder="Other Field"
              className="p-2 border rounded-md mt-2 w-full focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={(e) => handleOtherInput(e, "fieldOfInterest")}
              value={otherField}
            />
          )}
        </div>

        {/* Technical Skills */}
        <div>
          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg shadow">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {["Graphic Design", "Video Editing", "Content Writing", "Others"].map((item) => (
              <label key={item} className="flex items-center gap-2 p-2 rounded hover:bg-purple-50">
                <input
                  type="checkbox"
                  value={item}
                  onChange={(e) => handleCheckbox(e, "technicalSkills")}
                />
                {item}
              </label>
            ))}
          </div>
          {showOtherSkill && (
            <input
              type="text"
              placeholder="Other Skill"
              className="p-2 border rounded-md mt-2 w-full focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={(e) => handleOtherInput(e, "technicalSkills")}
              value={otherSkill}
            />
          )}
        </div>

        {/* Extra Curricular */}
        <div>
          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-lg shadow">
            Extra-Curricular
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {["Debate", "Dance", "Sports", "Photography", "Song", "Others"].map((item) => (
              <label key={item} className="flex items-center gap-2 p-2 rounded hover:bg-purple-50">
                <input
                  type="checkbox"
                  value={item}
                  onChange={(e) => handleCheckbox(e, "extraCurricular")}
                />
                {item}
              </label>
            ))}
          </div>
          {showOtherActivity && (
            <input
              type="text"
              placeholder="Other Activity"
              className="p-2 border rounded-md mt-2 w-full focus:ring-2 focus:ring-purple-400 shadow-sm"
              onChange={(e) => handleOtherInput(e, "extraCurricular")}
              value={otherActivity}
            />
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:scale-[1.02] transform transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
