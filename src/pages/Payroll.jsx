import React, { useState } from 'react';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { mockEmployees } from '../data/mockData';
import { DollarSign, FileText } from 'lucide-react';

const Payroll = () => {
  const [selectedPayslip, setSelectedPayslip] = useState(null);

  const payrollData = mockEmployees.map(emp => {
    const baseSalary = emp.salary / 12; // monthly base
    const allowance = baseSalary * 0.1; // 10% allowance
    const taxDeduction = baseSalary * 0.15; // 15% tax
    const otherDeductions = emp.attendance < 100 ? (100 - emp.attendance) * 20 : 0; // penalty
    const totalDeductions = taxDeduction + otherDeductions;
    const netSalary = baseSalary + allowance - totalDeductions;

    return {
      ...emp,
      monthlyBase: baseSalary,
      allowance,
      totalDeductions,
      netSalary
    };
  });

  const columns = [
    { header: 'Employee', render: (row) => (
      <div>
        <p className="font-medium text-gray-900">{row.name}</p>
        <p className="text-xs text-gray-500">{row.role}</p>
      </div>
    )},
    { header: 'Base (Monthly)', render: (row) => `$${row.monthlyBase.toFixed(2)}` },
    { header: 'Allowance', render: (row) => `$${row.allowance.toFixed(2)}` },
    { header: 'Deductions', render: (row) => (
      <span className="text-red-500">-${row.totalDeductions.toFixed(2)}</span>
    )},
    { header: 'Net Salary', render: (row) => (
      <span className="font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
        ${row.netSalary.toFixed(2)}
      </span>
    )},
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Payroll Management</h1>
        <p className="text-gray-500 text-sm mt-1">Review and generate employee payrolls and slips.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md border-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-lg shadow-inner">
              <DollarSign size={28} className="text-white" />
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Monthly Payroll</p>
              <h3 className="text-3xl font-bold text-white mt-1 drop-shadow-sm">
                ${payrollData.reduce((acc, curr) => acc + curr.netSalary, 0).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
              </h3>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Current Month Payroll">
        <Table 
          columns={columns} 
          data={payrollData} 
          renderRowActions={(row) => (
            <button 
              onClick={() => setSelectedPayslip(row)}
              className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-medium px-3 py-1.5 hover:bg-blue-50 rounded-lg transition-colors ml-auto border border-transparent hover:border-blue-100"
            >
              <FileText size={16} /> Payslip
            </button>
          )}
        />
      </Card>

      <Modal isOpen={!!selectedPayslip} onClose={() => setSelectedPayslip(null)} title="Employee Payslip">
        {selectedPayslip && (
          <div className="space-y-6">
            <div className="flex justify-between items-start border-b border-gray-100 pb-4">
              <div>
                <h4 className="font-bold text-lg text-gray-800">{selectedPayslip.name}</h4>
                <p className="text-gray-500 text-sm">{selectedPayslip.role} • {selectedPayslip.department}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">Period: March 2024</p>
                <p className="text-xs text-green-700 font-semibold bg-green-100 px-2 py-1 rounded inline-block mt-1 border border-green-200">Paid</p>
              </div>
            </div>

            <div className="space-y-3 pb-4 border-b border-gray-100">
              <h5 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Earnings</h5>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Basic Salary</span>
                <span className="font-medium">${selectedPayslip.monthlyBase.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Allowances</span>
                <span className="font-medium">+${selectedPayslip.allowance.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-3 pb-4 border-b border-gray-100">
              <h5 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Deductions</h5>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Taxes & Penalties</span>
                <span className="font-medium text-red-500">-${selectedPayslip.totalDeductions.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 bg-gray-50 p-4 rounded-lg">
              <h5 className="text-lg font-bold text-gray-800">Net Payable</h5>
              <span className="text-2xl font-bold text-green-600">${selectedPayslip.netSalary.toFixed(2)}</span>
            </div>

            <div className="pt-2 flex justify-end">
              <button className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors w-full shadow-sm">
                Download PDF
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Payroll;
