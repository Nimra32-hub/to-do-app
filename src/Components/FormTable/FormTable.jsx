import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './FormTable.css'

const FormTable = () => {
  return (
    <div className="container mt-5">
      {/* Filter Bar */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 filter-bar">
        <div className="d-flex flex-wrap gap-3 align-items-center">
          <input
            type="text"
            className="form-control search-box"
            placeholder="Search tasks..."
          />

          <select className="form-select filter-select">
            <option>All Categories</option>
            <option>Web Development</option>
            <option>Study</option>
            <option>Personal</option>
            <option>Work</option>
          </select>

          <select className="form-select filter-select">
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <button className="btn add-task-btn">
          <i className="bi bi-plus-circle me-2"></i>
          Add Task
        </button>
      </div>

      {/* Task Table */}
      <table className="table table-hover align-middle text-center task-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Priority</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>Fix navbar responsiveness</td>
            <td>Web Development</td>
            <td>2025-11-06</td>
            <td><span className="badge bg-danger">High</span></td>
            <td>Check layout on tablet</td>
            <td>
              <i className="bi bi-pencil-square text-warning edit-icon"></i>
              <i className="bi bi-trash text-danger delete-icon ms-2"></i>
            </td>
          </tr>
          <tr>
            <td>02</td>
            <td>API Error Handling</td>
            <td>Backend</td>
            <td>2025-11-10</td>
            <td><span className="badge bg-warning text-dark">Medium</span></td>
            <td>Handle 500 response codes</td>
            <td>
              <i className="bi bi-pencil-square text-warning edit-icon"></i>
              <i className="bi bi-trash text-danger delete-icon ms-2"></i>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default FormTable
