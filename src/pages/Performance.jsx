import React, { useState } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import { mockEmployees } from '../data/mockData';
import { Award, Target, AlertCircle } from 'lucide-react';

const Performance = () => {
  const [employees, setEmployees] = useState(mockEmployees.map(emp => ({
    ...emp,
    taskCompletion: Math.floor(Math.random() * 30) + 70, // random 70-100%
  })));

  // Calculate performance score & status
  const calculateScore = (attendance, tasks, rating) => {
    // Weightage: Attendance (30%), Tasks (40%), Rating (30%)
    const score = (attendance * 0.3) + (tasks * 0.4) + ((rating / 5) * 100 * 0.3);
    return Math.round(score);
  };

  const getStatus = (score) => {
    if (score >= 85) return { text: 'Promotion Eligible', color: 'bg-green-100 text-green-700 border-green-200' };
    if (score >= 65) return { text: 'Stable', color: 'bg-blue-100 text-blue-700 border-blue-200' };
    return { text: 'Needs Improvement', color: 'bg-red-100 text-red-700 border-red-200' };
  };

  const updateField = (id, field, value) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        return { ...emp, [field]: Number(value) };
      }
      return emp;
    }));
  };

  const columns = [
    { header: 'Employee', render: (row) => (
      <div>
        <p className="font-medium text-gray-900">{row.name}</p>
        <p className="text-xs text-gray-500">{row.department}</p>
      </div>
    )},
    { header: 'Attendance %', render: (row) => (
      <input 
        type="number" 
        value={row.attendance} 
        onChange={(e) => updateField(row.id, 'attendance', e.target.value)}
        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
        min="0" max="100"
      />
    )},
    { header: 'Task Completion %', render: (row) => (
      <input 
        type="number" 
        value={row.taskCompletion} 
        onChange={(e) => updateField(row.id, 'taskCompletion', e.target.value)}
        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
        min="0" max="100"
      />
    )},
    { header: 'Rating (1-5)', render: (row) => (
      <input 
        type="number" 
        value={row.performance} 
        onChange={(e) => updateField(row.id, 'performance', e.target.value)}
        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
        min="1" max="5" step="0.1"
      />
    )},
    { header: 'Score & Result', render: (row) => {
      const score = calculateScore(row.attendance, row.taskCompletion, row.performance);
      const status = getStatus(score);
      return (
        <div className="flex flex-col gap-1 items-start">
          <span className="font-semibold text-gray-800">{score}/100</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wide ${status.color}`}>
            {status.text}
          </span>
        </div>
      );
    }}
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Performance Review</h1>
        <p className="text-gray-500 text-sm mt-1">Evaluate employee performance and eligibility.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Top Performers</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {employees.filter(e => calculateScore(e.attendance, e.taskCompletion, e.performance) >= 85).length}
            </h3>
          </div>
        </Card>
        
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Average Score</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {Math.round(employees.reduce((acc, emp) => acc + calculateScore(emp.attendance, emp.taskCompletion, emp.performance), 0) / employees.length)}
            </h3>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-lg">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Needs Improvement</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {employees.filter(e => calculateScore(e.attendance, e.taskCompletion, e.performance) < 65).length}
            </h3>
          </div>
        </Card>
      </div>

      <Card title="Employee Evaluation">
        <Table columns={columns} data={employees} />
      </Card>
    </div>
  );
};

export default Performance;
