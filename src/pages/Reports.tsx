import React, { useEffect, useState } from 'react';
import { Filter, Download } from 'lucide-react';
import axios from 'axios';

const mockReports = [
  { id: 1, employee: 'Alice Smith', date: '2026-05-06', tasksCompleted: 5, status: 'Completed', hoursLogged: 8 },
  { id: 2, employee: 'Bob Jones', date: '2026-05-06', tasksCompleted: 2, status: 'Pending', hoursLogged: 4 },
  { id: 3, employee: 'Alice Smith', date: '2026-05-05', tasksCompleted: 6, status: 'Completed', hoursLogged: 8 },
];

const Reports: React.FC = () => {
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredReports = mockReports.filter(r => {
    return (dateFilter === '' || r.date === dateFilter) &&
           (statusFilter === '' || r.status === statusFilter);
  });

  useEffect(()=>{
    (async()=>{
      const data = await axios.get("http://localhost:4001/employee")
      const data1 = await axios.get("http://localhost:4001/employee")
      console.log(data)
    })()
  },[])

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Employee Daily Reports</h2>
          <p>View and filter daily activity reports</p>
        </div>
        <button className="btn btn-secondary">
          <Download size={18} /> Export
        </button>
      </div>

      <div className="card mb-6">
        <h3 className="mb-4 flex items-center gap-2" style={{ fontSize: '1rem' }}><Filter size={18} /> Filters</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Date Filter (Calendar)</label>
            <input 
              type="date" 
              className="input-field" 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label>Status Filter</label>
            <select 
              className="input-field"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Employee</th>
                <th>Tasks Completed</th>
                <th>Hours Logged</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map(r => (
                <tr key={r.id}>
                  <td>{r.date}</td>
                  <td style={{ fontWeight: 500 }}>{r.employee}</td>
                  <td>{r.tasksCompleted}</td>
                  <td>{r.hoursLogged}h</td>
                  <td>
                    <span className={`badge ${r.status === 'Completed' ? 'badge-success' : 'badge-warning'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center" style={{ padding: '2rem' }}>No reports found for selected filters</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
