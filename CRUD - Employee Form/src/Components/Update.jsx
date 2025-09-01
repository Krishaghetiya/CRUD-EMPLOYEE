import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Update = () => {
  let { id } = useParams();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    empId: "",
    name: "",
    position: "",
    department: "",
    salary: "",
    email: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:3000/employees/" + id)
      .then((res) => setValues(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put("http://localhost:3000/employees/" + id, values)
      .then(() => {
        alert("Employee Updated Successfully!");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md border border-gray-700 shadow-2xl rounded-2xl p-10">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent text-center mb-10">
          Edit Employee Details
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Emp ID */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">
              Employee ID:
            </label>
            <input
              type="text"
              placeholder="Enter Employee ID"
              name="empId"
              value={values.empId}
              onChange={(e) => setValues({ ...values, empId: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Name */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">Name:</label>
            <input
              type="text"
              placeholder="Enter Name"
              name="name"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Position */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">Position:</label>
            <input
              type="text"
              placeholder="Enter Position"
              name="position"
              value={values.position}
              onChange={(e) => setValues({ ...values, position: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Department */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">Department:</label>
            <input
              type="text"
              placeholder="Enter Department"
              name="department"
              value={values.department}
              onChange={(e) => setValues({ ...values, department: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Salary */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">Salary:</label>
            <input
              type="number"
              placeholder="Enter Salary"
              name="salary"
              value={values.salary}
              onChange={(e) => setValues({ ...values, salary: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold text-fuchsia-400">Email:</label>
            <input
              type="email"
              placeholder="Enter Email"
              name="email"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 text-gray-200 rounded-lg shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-6 pt-6">
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
            >
              Update
            </button>

            <Link to={"/"}>
              <button
                type="button"
                className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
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

export default Update;
