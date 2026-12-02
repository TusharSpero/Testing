import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://127.0.0.1:8000/api/employees/';

function App() {

  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  });

  const [editId, setEditId] = useState(null);

  const fetchEmployees = async () => {
    const response = await axios.get(API);
    setEmployees(response.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}${editId}/`, form);
    } else {
      await axios.post(API, form);
    }

    setForm({
      name: '',
      email: '',
      department: '',
      salary: ''
    });

    setEditId(null);
    fetchEmployees();
  };

  const handleEdit = (employee) => {
    setEditId(employee.id);

    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: employee.salary
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}${id}/`);
    fetchEmployees();
  };

  return (
    <div style={{ padding: '30px' }}>

      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          placeholder="Salary"
          value={form.salary}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? 'Update Employee' : 'Add Employee'}
        </button>

      </form>

      <h2>Employee List</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>

              <td>
                <button onClick={() => handleEdit(emp)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default App;