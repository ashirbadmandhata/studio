import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileSpreadsheet, HandCoins, Users } from "lucide-react";

const reportTypes = [
  {
    title: "Full Payroll Summary",
    description: "A complete summary of all payroll transactions for the selected period.",
    icon: <HandCoins className="h-8 w-8 text-primary" />,
  },
  {
    title: "Employee Data Report",
    description: "An export of all active employee information, including contact details and positions.",
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: "Attendance Log",
    description: "Detailed attendance records for all employees, including leaves and absences.",
    icon: <FileSpreadsheet className="h-8 w-8 text-primary" />,
  },
];

export default function AdminReportsPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Company Reports</h1>
        <p className="text-muted-foreground">Generate and download reports for your records.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reportTypes.map((report) => (
          <Card key={report.title} className="flex flex-col">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
               <div className="bg-primary/10 p-3 rounded-full">
                {report.icon}
               </div>
              <div className="grid gap-1">
                <CardTitle>{report.title}</CardTitle>
                <CardDescription>
                  {report.description}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-1" />
            <CardFooter>
              <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
