import React, { useEffect, useState } from 'react';
import api from '../utils/api';

// API helpers (can be in this file or a separate api service file)
export const getEmployees = () => api.get('/employees');
export const addEmployee = (employee) => api.post('/employees', employee);
export const updateEmployee = (id, employee) => api.put(`/employees/${id}`, employee);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);

// --- SIMPLIFIED Employee Detail Modal ---
const EmployeeDetailModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="p-6">
          <div className="flex justify-between items-center pb-4 mb-4 border-b">
            <h2 className="text-2xl font-bold text-gray-800">Employee Details</h2>
            <button onClick={onClose} className="text-3xl text-gray-500 hover:text-gray-800">&times;</button>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between"><span className="font-semibold text-gray-600">Employee ID:</span> <span className="font-mono bg-gray-100 px-2 py-1 rounded">{employee.employeeId}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-gray-600">Name:</span> <span>{employee.name}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-gray-600">Username:</span> <span className="font-mono">{employee.username}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-gray-600">Department:</span> <span>{employee.departmentName || 'N/A'}</span></div>
            <div className="flex justify-between"><span className="font-semibold text-gray-600">Role:</span> <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">{employee.role}</span></div>
          </div>

          <div className="flex justify-end mt-6 pt-4 border-t">
            <button onClick={onClose} className="bg-gray-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-700">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- MAIN COMPONENT ---
const SAEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // SIMPLIFIED state for adding a new employee
  const [newEmployee, setNewEmployee] = useState({
    employeeId: '',
    name: '',
    departmentId: '',
    role: 'EMPLOYEE',
    username: '',
    password: ''
  });

  // SIMPLIFIED state for editing an employee
  const [editEmployee, setEditEmployee] = useState({
    employeeId: '',
    name: '',
    departmentId: '',
    role: ''
  });

  useEffect(() => {
    fetchEmployees();
    api.get('/departments').then(res => setDepartments(res.data));
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error('Failed to fetch employees:', err);
    }
  };

  const handleView = (employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee(prev => ({ ...prev, [name]: value }));
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditEmployee(prev => ({ ...prev, [name]: value }));
  };

  // SIMPLIFIED submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    // The employeeData object now exactly matches the CreateEmployeeDTO
    try {
      await addEmployee(newEmployee);
      setShowAddModal(false);
      setNewEmployee({ employeeId: '', name: '', departmentId: '', role: 'EMPLOYEE', username: '', password: '' });
      fetchEmployees();
    } catch (err) {
      console.error('Failed to add employee:', err);
      alert("Failed to add employee. Check console for details.");
    }
  };

  const handleEdit = (employee) => {
    setEditEmployee({
      employeeId: employee.employeeId,
      name: employee.name,
      departmentId: departments.find(d => d.name === employee.departmentName)?.id || '',
      role: employee.role || ''
    });
    setShowEditModal(true);
  };

  // SIMPLIFIED edit submit handler
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    // The employeeData object now matches the UpdateEmployeeDTO
    const employeeDataToUpdate = {
        name: editEmployee.name,
        departmentId: editEmployee.departmentId,
        role: editEmployee.role,
    };
    try {
      await updateEmployee(editEmployee.employeeId, employeeDataToUpdate);
      setShowEditModal(false);
      fetchEmployees();
    } catch (err)      {
      console.error('Failed to update employee:', err);
      alert("Failed to update employee. Check console for details.");
    }
  };

  const handleDelete = async (employeeId) => {
    if (!window.confirm(`Are you sure you want to delete Employee ID: ${employeeId}?`)) return;
    try {
      await deleteEmployee(employeeId);
      fetchEmployees();
    } catch (err) {
      alert('Failed to delete employee.');
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">All Employees</h2>
          <button
            className="px-4 py-2 bg-green-600 text-white font-bold rounded-lg shadow-sm hover:bg-green-700 transition-colors"
            onClick={() => setShowAddModal(true)}
          >
            Add Employee
          </button>
        </div>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Employee ID</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.map(emp => (
                <tr key={emp.employeeId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-gray-900">{emp.employeeId}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.name}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.departmentName}</td>
                  <td className="px-6 py-4"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">{emp.role}</span></td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center items-center space-x-2">
                        <button onClick={() => handleView(emp)} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700">View</button>
                        <button onClick={() => handleEdit(emp)} className="bg-yellow-500 text-white font-bold py-2 px-4 rounded-md hover:bg-yellow-600">Edit</button>
                        <button onClick={() => handleDelete(emp.employeeId)} className="bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:bg-red-700">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showViewModal && <EmployeeDetailModal employee={selectedEmployee} onClose={() => setShowViewModal(false)} />}

      {/* --- SIMPLIFIED Add Employee Modal --- */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
            <h3 className="text-2xl font-bold mb-6">Add New Employee</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="employeeId" placeholder="Employee ID *" value={newEmployee.employeeId} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md" />
              <input type="text" name="name" placeholder="Employee Name *" value={newEmployee.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md" />
              <input type="text" name="username" placeholder="Username *" value={newEmployee.username} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md" />
              <input type="password" name="password" placeholder="Password *" value={newEmployee.password} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md" />
              <select name="departmentId" value={newEmployee.departmentId} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md">
                <option value="">Select Department *</option>
                {departments.map(dept => (<option key={dept.id} value={dept.id}>{dept.name}</option>))}
              </select>
              <select name="role" value={newEmployee.role} onChange={handleChange} required className="w-full px-3 py-2 border rounded-md">
                <option value="EMPLOYEE">Employee</option>
                <option value="SYSTEM_ADMIN">System Admin</option>
              </select>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Add Employee</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- SIMPLIFIED Edit Employee Modal --- */}
      {showEditModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
            <h3 className="text-xl font-bold mb-4">Edit Employee</h3>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input type="text" name="employeeId" value={editEmployee.employeeId} disabled className="w-full px-3 py-2 border rounded-md bg-gray-100" />
              <input type="text" name="name" placeholder="Employee Name" value={editEmployee.name} onChange={handleEditChange} required className="w-full px-3 py-2 border rounded-md" />
              <select name="departmentId" value={editEmployee.departmentId} onChange={handleEditChange} required className="w-full px-3 py-2 border rounded-md">
                <option value="">Select Department</option>
                {departments.map(dept => (<option key={dept.id} value={dept.id}>{dept.name}</option>))}
              </select>
              <select name="role" value={editEmployee.role} onChange={handleEditChange} required className="w-full px-3 py-2 border rounded-md">
                <option value="EMPLOYEE">Employee</option>
                <option value="SYSTEM_ADMIN">System Admin</option>
              </select>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SAEmployees; // Changed component name to match convention