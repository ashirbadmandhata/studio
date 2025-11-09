import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { payrollData, employees, attendance } from "@/lib/placeholder-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, CalendarDays, DollarSign, FileText } from "lucide-react";

// Assuming a logged-in employee with ID 'emp1'
const currentEmployee = employees[1];
const employeePayroll = payrollData.filter(p => p.employeeId === currentEmployee.id).slice(0, 3);
const employeeAttendance = attendance.filter(a => a.employeeId === currentEmployee.id);
const presentDays = employeeAttendance.filter(a => a.status === 'Present').length;
const leaveDays = employeeAttendance.filter(a => a.status === 'Leave').length;

export default function EmployeeDashboard() {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Welcome back, {currentEmployee.name}!</h1>
          <p className="text-muted-foreground">Here's a summary of your activity.</p>
        </div>
        <Button asChild>
          <Link href="/employee/leaves">
            Request Leave
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Net Salary</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(employeePayroll[0]?.netSalary || 0)}</div>
            <p className="text-xs text-muted-foreground">Paid on {formatDate(employeePayroll[0]?.payPeriod.split(' - ')[1] || '2023-06-25')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance (Last 30 days)</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{presentDays} / {presentDays + leaveDays} Days</div>
            <p className="text-xs text-muted-foreground">{leaveDays} days on leave</p>
            <Progress value={(presentDays / 30) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Leave Requests</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1 Pending</div>
            <p className="text-xs text-muted-foreground">2 Approved this year</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Payouts</CardTitle>
          <CardDescription>Your last three salary payments.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pay Period</TableHead>
                <TableHead>Gross Salary</TableHead>
                <TableHead>Deductions</TableHead>
                <TableHead className="text-right">Net Salary</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employeePayroll.map((payout) => (
                <TableRow key={payout.id}>
                  <TableCell>{payout.payPeriod}</TableCell>
                  <TableCell>{formatCurrency(payout.grossSalary)}</TableCell>
                  <TableCell className="text-destructive">-{formatCurrency(payout.deductions)}</TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(payout.netSalary)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={payout.status === 'Paid' ? 'default' : 'secondary'}>{payout.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
