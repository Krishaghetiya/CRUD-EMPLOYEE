import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Search
  let filteredData = data.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const recordsPerPage = 10;
  const lastIndex = recordsPerPage * currentPage;
  const firstIndex = lastIndex - recordsPerPage;
  const currentRecords = filteredData.slice(firstIndex, lastIndex);
  const totalPage = Math.ceil(data.length / recordsPerPage);

  useEffect(() => {
    axios
      .get("http://localhost:3000/employees")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // Delete
  const handleRemove = (id) => {
    axios
      .delete("http://localhost:3000/employees/" + id)
      .then(() => {
        alert("Employee Deleted Successfully!");
        window.location.reload();
      })
      .catch();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 p-8">
      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-md border border-gray-700 shadow-2xl rounded-2xl p-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 mb-10">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent tracking-wide">
            Employee Records
          </h1>

          <div className="flex gap-4">
            <input
              placeholder="🔍 Search employees..."
              className="px-5 py-3 rounded-full bg-gray-900 border border-gray-700 text-gray-200 shadow focus:ring-2 focus:ring-fuchsia-500 outline-none"
              type="text"
              onChange={(e) => setSearch(e.target.value)}
            />

            <Link to="/insert">
              <button className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition">
                + Add Employee
              </button>
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-fuchsia-600 to-purple-700 text-white">
                {["Emp ID", "Name", "Position", "Department", "Salary", "Email", "Actions"].map(
                  (col, idx) => (
                    <th
                      key={idx}
                      className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {currentRecords.map((record, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-gray-900/60" : "bg-gray-800/50"
                  } hover:bg-gray-700 transition`}
                >
                  <td className="px-6 py-4 text-fuchsia-400 font-medium">{record.empId}</td>
                  <td className="px-6 py-4">{record.name}</td>
                  <td className="px-6 py-4">{record.position}</td>
                  <td className="px-6 py-4">{record.department}</td>
                  <td className="px-6 py-4 text-emerald-400 font-semibold">
                    ₹{record.salary}
                  </td>
                  <td className="px-6 py-4">{record.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <Link to={`/update/${record.id}`}>
                        <button className="px-4 py-2 text-sm bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-lg shadow hover:opacity-90 transition">
                          Update
                        </button>
                      </Link>

                      <button
                        onClick={() => handleRemove(record.id)}
                        className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg shadow hover:opacity-90 transition"
                      >
                        Delete
                      </button>

                      <Link to={`/read/${record.id}`}>
                        <button className="px-4 py-2 text-sm bg-gradient-to-r from-emerald-400 to-teal-500 text-white rounded-lg shadow hover:opacity-90 transition">
                          Read
                        </button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-10 gap-6">
          <button
            className="px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-medium shadow hover:opacity-90 transition disabled:opacity-40"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ⬅ Previous
          </button>

          <span className="text-lg font-semibold text-gray-400">
            {currentPage} of {totalPage}
          </span>

          <button
            className="px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white font-medium shadow hover:opacity-90 transition disabled:opacity-40"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPage}
          >
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
