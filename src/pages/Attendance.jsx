import React, { useState } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import { mockEmployees } from '../data/mockData';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState(
    mockEmployees.map(emp => ({
      ...emp,
      status: 'Present'
    }))
  );

  const updateStatus = (id, newStatus) => {
    setAttendanceData(prev => prev.map(emp => 
      emp.id === id ? { ...emp, status: newStatus } : emp
    ));
  };

  const columns = [
    { header: 'Employee', render: (row) => (
      <div>
        <p className="font-medium text-gray-900">{row.name}</p>
        <p className="text-xs text-gray-500">{row.department}</p>
      </div>
    )},
    { header: 'Overall Attendance', render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-full max-w-[120px] bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full rounded-full ${row.attendance < 75 ? 'bg-red-500' : 'bg-green-500'}`} 
            style={{ width: `${row.attendance}%` }}
          ></div>
        </div>
        <span className={`text-xs font-semibold ${row.attendance < 75 ? 'text-red-600' : 'text-gray-700'}`}>
          {row.attendance}%
        </span>
      </div>
    )},
    { header: 'Today\'s Status', render: (row) => (
      <select 
        value={row.status}
        onChange={(e) => updateStatus(row.id, e.target.value)}
        className={`text-sm rounded-lg px-3 py-1.5 border outline-none font-medium transition-colors cursor-pointer ${
          row.status === 'Present' ? 'bg-green-50 text-green-700 border-green-200' :
          row.status === 'Absent' ? 'bg-red-50 text-red-700 border-red-200' :
          'bg-yellow-50 text-yellow-700 border-yellow-200'
        }`}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Late">Late</option>
      </select>
    )}
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Attendance Tracker</h1>
        <p className="text-gray-500 text-sm mt-1">Monitor and mark daily employee attendance.</p>
      </div>

      <Card>
        <Table columns={columns} data={attendanceData} />
      </Card>
    </div>
  );
};

export default Attendance;
