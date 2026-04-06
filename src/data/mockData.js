export const mockEmployees = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", department: "Engineering", role: "Frontend Dev", salary: 75000, joinDate: "2023-01-15", attendance: 95, performance: 4.5 },
  { id: 2, name: "Bob Smith", email: "bob@example.com", department: "Marketing", role: "SEO Specialist", salary: 60000, joinDate: "2022-11-01", attendance: 88, performance: 3.8 },
  { id: 3, name: "Charlie Davis", email: "charlie@example.com", department: "HR", role: "HR Manager", salary: 80000, joinDate: "2021-06-20", attendance: 98, performance: 4.8 },
  { id: 4, name: "Diana Prince", email: "diana@example.com", department: "Sales", role: "Account Executive", salary: 65000, joinDate: "2024-02-10", attendance: 71, performance: 3.2 },
  { id: 5, name: "Evan Wright", email: "evan@example.com", department: "Engineering", role: "Backend Dev", salary: 85000, joinDate: "2022-09-15", attendance: 92, performance: 4.0 },
  { id: 6, name: "Fiona Gallagher", email: "fiona@example.com", department: "Finance", role: "Accountant", salary: 72000, joinDate: "2023-04-05", attendance: 99, performance: 4.9 },
  { id: 7, name: "George Costanza", email: "george@example.com", department: "Operations", role: "Operations Manager", salary: 68000, joinDate: "2021-12-12", attendance: 65, performance: 2.5 },
  { id: 8, name: "Hannah Abbott", email: "hannah@example.com", department: "Engineering", role: "DevOps Engineer", salary: 90000, joinDate: "2023-08-22", attendance: 85, performance: 3.9 }
];

export const mockDashboardStats = {
  totalEmployees: 45,
  totalSalaryExpense: 345000,
  averageAttendance: 88.5,
  recentActivities: [
    { id: 1, action: "New employee Alice Johnson joined", date: "2024-03-01" },
    { id: 2, action: "Payroll processed for February", date: "2024-02-28" },
    { id: 3, action: "George Costanza marked absent", date: "2024-02-27" }
  ],
  departmentDistribution: [
    { name: "Engineering", value: 15 },
    { name: "Sales", value: 10 },
    { name: "Marketing", value: 8 },
    { name: "HR", value: 4 },
    { name: "Finance", value: 5 },
    { name: "Operations", value: 3 }
  ]
};
