"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, CalendarDays, DollarSign, FileText } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { Payroll, Attendance, LeaveRequest } from "@/lib/types";

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const firestore = useFirestore();

  const payrollQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.id, 'payrolls'), limit(3)) : null,
    [user, firestore]
  );
  const { data: employeePayroll } = useCollection<Payroll>(payrollQuery);

  const attendanceQuery = useMemoFirebase(() =>
    user ? collection(firestore, 'users', user.id, 'attendance') : null,
    [user, firestore]
  );
  const { data: employeeAttendance } = useCollection<Attendance>(attendanceQuery);

  const leaveQuery = useMemoFirebase(() => 
    user ? query(collection(firestore, 'users', user.id, 'leaveRequests'), where('status', '==', 'Pending')) : null,
    [user, firestore]
  );
  const { data: pendingLeaves } = useCollection<LeaveRequest>(leaveQuery);
  
  const approvedLeaveQuery = useMemoFirebase(() => 
  user ? query(collection(firestore, 'users', user.id, 'leaveRequests'), where('status', '==', 'Approved')) : null,
  [user, firestore]
);
const { data: approvedLeaves } = useCollection<LeaveRequest>(approvedLeaveQuery);


  const presentDays = employeeAttendance?.filter(a => a.status === 'Present').length || 0;
  const totalDays = employeeAttendance?.length || 30; // Assume 30 if no data
  const leaveDays = employeeAttendance?.filter(a => a.status === 'Leave').length || 0;

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Welcome back, {user.name}!</h1>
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
            <div className="text-2xl font-bold">{formatCurrency(employeePayroll?.[0]?.netSalary || 0)}</div>
            <p className="text-xs text-muted-foreground">Paid on {formatDate(employeePayroll?.[0]?.payPeriod.split(' - ')[1] || new Date().toISOString())}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance (Last 30 days)</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{presentDays} / {totalDays} Days</div>
            <p className="text-xs text-muted-foreground">{leaveDays} days on leave</p>
            <Progress value={(presentDays / totalDays) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Leave Requests</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingLeaves?.length || 0} Pending</div>
            <p className="text-xs text-muted-foreground">{approvedLeaves?.length || 0} Approved this year</p>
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
              {employeePayroll?.map((payout) => (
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
