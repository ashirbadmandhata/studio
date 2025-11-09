export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  dateOfJoining: string;
  salary: number;
  status: 'Active' | 'On Leave' | 'Inactive';
  avatar: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  payPeriod: string;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
}

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Leave';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
