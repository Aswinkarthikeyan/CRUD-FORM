
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const API = "http://localhost:5000/api/crud"

const App = () => {

  // Allowed skills
  const allowedSkills = [
    'React',
    'Node.js',
    'Express.js',
    'MongoDB',
    'HTML',
    'CSS',
    'Javascript'
  ]

  // States
  const [skillInput, setSkillInput] = useState('')
  const [skills, setSkills] = useState([])
  const [sugg, setSugg] = useState([])

  const [myData, setMyData] = useState({
    name: "",
    email: "",
    degree: "",
    salary: ""
  })

  const [regData, setRegData] = useState([])

  // Stores the ID of the employee being edited
  const [editingId, setEditingId] = useState(null)

  // Fetch all employee records
  const getDatas = async () => {
    try {
      const response = await axios.get(`${API}/getData`)

      setRegData(response.data.get)

    } catch (error) {
      console.log(error.response?.data || error.message)
    }
  }

  // Fetch records when component loads
  useEffect(() => {
    getDatas()
  }, [])

  // Handle normal input fields
  const handleChange = (e) => {
    setMyData({
      ...myData,
      [e.target.name]: e.target.value
    })
  }

  // Handle skills autocomplete
  const handleSkillChange = (e) => {

    const value = e.target.value

    setSkillInput(value)

    if (value.trim() === "") {
      setSugg([])
      return
    }

    const filtered = allowedSkills.filter((skill) =>
      skill.toLowerCase().includes(value.trim().toLowerCase()) &&
      !skills.includes(skill)
    )

    setSugg(filtered)
  }

  // Add skill
  const addSkills = (skill) => {

    if (!skill || skills.includes(skill)) return

    setSkills((prev) => [...prev, skill])

    setSkillInput("")
    setSugg([])
  }

  // Handle Enter key
  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      e.preventDefault()

      if (sugg.length > 0) {
        addSkills(sugg[0])
      }
    }
  }

  // Remove selected skill
  const handleRemove = (skillToRemove) => {

    setSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    )
  }

  // Reset form
  const resetForm = () => {

    setMyData({
      name: "",
      email: "",
      degree: "",
      salary: ""
    })

    setSkills([])
    setSkillInput("")
    setSugg([])
    setEditingId(null)
  }

  // CREATE and UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault()

    if (skills.length === 0) {
      alert("Please select at least one skill!")
      return
    }

    const finalData = {
      ...myData,
      skills: skills,
      salary: Number(myData.salary)
    }

    try {

      if (editingId) {

        // UPDATE existing employee
        const update = await axios.put(
          `${API}/updateData/${editingId}`,
          finalData
        )

        alert(update.data.msg)

      } else {

        // CREATE new employee
        const add = await axios.post(
          `${API}/addData`,
          finalData
        )

        alert(add.data.msg)
      }

      // Refresh employee list
      await getDatas()

      // Clear form
      resetForm()

      window.scrollTo({
        top:'600',
        behavior:'smooth'
      })

    } catch (error) {

      console.log(error.response?.data || error.message)

      alert(
        error.response?.data?.msg || "Something went wrong!"
      )
    }
  }

  // EDIT employee
  const handleEdit = (employee) => {

    // Store employee ID
    setEditingId(employee._id)

    // Populate form fields
    setMyData({
      name: employee.name,
      email: employee.email,
      degree: employee.degree,
      salary: employee.salary
    })

    // Populate selected skills
    setSkills(employee.skills)

    // Clear autocomplete
    setSkillInput("")
    setSugg([])

    // Scroll to form
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  // DELETE employee
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    )

    if (!confirmDelete) return

    try {

      const deleted = await axios.delete(
        `${API}/deleteData/${id}`
      )

      alert(deleted.data.msg)

      // Refresh employee list
      await getDatas()

      // If currently editing the deleted employee
      if (editingId === id) {
        resetForm()
      }

    } catch (error) {

      console.log(error.response?.data || error.message)

      alert(
        error.response?.data?.msg || "Delete failed!"
      )
    }
  }

  return (
    <>

      {/* EMPLOYEE FORM */}

      <div className="main flex min-h-screen flex-col justify-center items-center gap-10 bg-amber-50 p-5">

        <div className="card flex rounded bg-amber-100">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 p-5 w-100"
          >

            <h2 className="font-bold text-xl text-center">
              {editingId ? "UPDATE EMPLOYEE" : "REGISTER EMPLOYEE"}
            </h2>

            {/* Name */}
            <input
              type="text"
              name="name"
              value={myData.name}
              placeholder="Name"
              onChange={handleChange}
              required
              className="bg-gray-300 p-2 rounded"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              value={myData.email}
              placeholder="Email"
              onChange={handleChange}
              required
              className="bg-gray-300 p-2 rounded"
            />

            {/* Skills */}
            <input
              type="text"
              value={skillInput}
              placeholder="Search Skills"
              onChange={handleSkillChange}
              onKeyDown={handleKeyDown}
              className="bg-gray-300 p-2 rounded"
            />

            {/* Suggestions */}
            {sugg.length > 0 && (

              <div className="suggestion">

                {sugg.map((skill, index) => (

                  <div
                    onClick={() => addSkills(skill)}
                    className="bg-amber-200 hover:bg-amber-300 cursor-pointer p-2 rounded"
                    key={index}
                  >
                    {skill}
                  </div>

                ))}

              </div>

            )}

            {/* Selected Skills */}
            <div className="flex flex-wrap gap-2">

              {skills.map((skill, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3 bg-amber-50 p-2 rounded"
                >

                  {skill}

                  <button
                    type="button"
                    onClick={() => handleRemove(skill)}
                    className="text-red-600 font-bold"
                  >
                    x
                  </button>

                </div>

              ))}

            </div>

            {skills.length === 0 && (
              <span className="text-xs text-red-500">
                *No Skills Selected*
              </span>
            )}

            {/* Degree */}
            <input
              type="text"
              name="degree"
              value={myData.degree}
              placeholder="Degree"
              onChange={handleChange}
              required
              className="bg-gray-300 p-2 rounded"
            />

            {/* Salary */}
            <input
              type="number"
              name="salary"
              value={myData.salary}
              placeholder="Salary"
              onChange={handleChange}
              required
              min="0"
              className="bg-gray-300 p-2 rounded"
            />

            {/* Submit */}
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 p-2 rounded text-white font-bold"
            >
              {editingId ? "UPDATE" : "REGISTER"}
            </button>

            {/* Cancel Edit */}
            {editingId && (

              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 hover:bg-gray-600 p-2 rounded text-white"
              >
                CANCEL EDIT
              </button>

            )}

          </form>

        </div>

      </div>


      {/* EMPLOYEE RECORDS */}

      <div className="main grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-5 bg-amber-50">

        {regData.map((employee) => (

          <div
            className="cards bg-amber-100 flex flex-col gap-4 p-5 rounded-2xl"
            key={employee._id}
          >

            {/* <span>
              <b>ID:</b> {employee._id}
            </span> */}

            <span>
              <b>Name:</b> {employee.name}
            </span>

            <span>
              <b>Email:</b> {employee.email}
            </span>

            <span>
              <b>Degree:</b> {employee.degree}
            </span>

            <span>
              <b>Salary:</b> {employee.salary} LPA
            </span>

            <div>
              <b>Skills:</b>

              <div className="flex flex-wrap gap-2 mt-2">

                {employee.skills.map((skill, index) => (

                  <span
                    key={index}
                    className="bg-amber-200 p-2 rounded text-sm"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            <div className="flex gap-2 mt-auto">

              <button
                onClick={() => handleEdit(employee)}
                className="bg-blue-400 hover:bg-blue-500 p-3 rounded flex-1"
              >
                EDIT
              </button>

              <button
                onClick={() => handleDelete(employee._id)}
                className="bg-red-400 hover:bg-red-500 p-3 rounded flex-1"
              >
                DELETE
              </button>

            </div>

          </div>

        ))}

      </div>

    </>
  )
}

export default App
