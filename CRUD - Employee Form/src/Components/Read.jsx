import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Read = () => {
  const [data, setData] = useState({})
  let { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('http://localhost:3000/employees/' + id)
      .then((res) => { setData(res.data) })
      .catch((err) => console.log(err))
  }, [id])

  const handleDelete = (id) => {
    axios.delete("http://localhost:3000/employees/" + id)
      .then(() => {
        alert("Employee Deleted Successfully!")
        navigate("/")
      })
      .catch((err) => console.log(err))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-200 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md border border-gray-700 shadow-2xl rounded-2xl p-10">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent text-center mb-10">
          Employee Details
        </h1>

        {/* Employee Info */}
        <div className="space-y-4 mb-10 text-gray-300">
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Employee ID:</span> {data.empId}</p>
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Name:</span> {data.name}</p>
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Position:</span> {data.position}</p>
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Department:</span> {data.department}</p>
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Salary:</span> <span className="text-emerald-400">₹{data.salary}</span></p>
          <p className="text-lg"><span className="font-semibold text-fuchsia-400">Email:</span> {data.email}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-6 justify-center">
          <Link to={`/update/${id}`}>
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition">
              Update
            </button>
          </Link>

          <button 
            onClick={() => handleDelete(id)} 
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition"
          >
            Delete
          </button>

          <Link to={"/"}>
            <button className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition">
              Back
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Read
