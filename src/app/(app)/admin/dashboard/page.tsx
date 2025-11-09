"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Users, DollarSign, BarChart, Activity } from "lucide-react"
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { payrollData, employees, attendance, recentActivities } from "@/lib/placeholder-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const totalEmployees = employees.length;
const totalPayroll = payrollData.reduce((acc, p) => acc + p.netSalary, 0);
const attendanceRate = (attendance.filter(a => a.status === 'Present').length / (totalEmployees * 30)) * 100; // Assuming 30 day period

const chartData = [
  { name: 'Jan', total: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'Feb', total: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'Mar', total: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'Apr', total: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'May', total: Math.floor(Math.random() * 50000) + 10000 },
  { name: 'Jun', total: totalPayroll },
]


export default function AdminDashboard() {
  return (
    <div className="flex-1 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">+2 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Payroll</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPayroll.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendanceRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">-0.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{employees.filter(e => e.status === 'Active').length}</div>
            <p className="text-xs text-muted-foreground">Currently on the platform</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Payroll Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <RechartsBarChart data={chartData}>
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value / 1000}K`}
                />
                 <Tooltip
                    contentStyle={{ 
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))'
                    }}
                 />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Updates from across the organization.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {recentActivities.map((activity, index) => {
                 const employee = employees.find(e => e.id === activity.employeeId);
                 if (!employee) return null;
                 return (
                    <div className="flex items-center" key={index}>
                        <Avatar className="h-9 w-9">
                        <AvatarImage src={employee.avatar} alt="Avatar" />
                        <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{employee.name}</p>
                        <p className="text-sm text-muted-foreground">{activity.activity}</p>
                        </div>
                        <div className="ml-auto font-medium">
                            <Badge variant={activity.type === 'Positive' ? 'default' : 'secondary'}>{activity.time}</Badge>
                        </div>
                    </div>
                 )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
