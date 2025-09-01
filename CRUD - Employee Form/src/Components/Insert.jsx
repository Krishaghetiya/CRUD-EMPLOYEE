import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Insert = () => {
  const [values, setValues] = useState({
    empId: "",
    name: "",
    position: "",
    department: "",
    salary: "",
    email: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/employees", values)
      .then(() => {
        alert("Employee Added Successfully!");
        navigate("/");
      })
      .catch(() => {
        alert("Error adding employee");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md border border-gray-700 shadow-2xl rounded-2xl p-10">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent text-center mb-10">
          Insert New Employee
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            { label: "Employee ID", type: "text", field: "empId" },
            { label: "Name", type: "text", field: "name" },
            { label: "Position", type: "text", field: "position" },
            { label: "Department", type: "text", field: "department" },
            { label: "Salary", type: "number", field: "salary" },
            { label: "Email", type: "email", field: "email" },
          ].map((input, idx) => (
            <div key={idx}>
              <label className="block mb-1 font-semibold text-gray-300">
                {input.label}:
              </label>
              <input
                type={input.type}
                placeholder={`Enter ${input.label}`}
                onChange={(e) =>
                  setValues({ ...values, [input.field]: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
                required
              />
            </div>
          ))}

          {/* Buttons */}
          <div className="flex justify-center gap-6 pt-6">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
            >
              Submit
            </button>

            <Link to={"/"}>
              <button
                type="button"
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
              >
                Back
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Insert;
