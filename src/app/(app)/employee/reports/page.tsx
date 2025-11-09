"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Download, FileText, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { generateEmployeeReport } from '@/ai/flows/employee-download-ai-report';
import { employees } from '@/lib/placeholder-data';

export default function EmployeeReportsPage() {
  const { user } = useAuth();
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateReport = async () => {
    if (!user) return;
    const employee = employees.find(e => e.email === user.email) || employees[1];

    setLoading(true);
    setError('');
    setReport('');

    try {
      const result = await generateEmployeeReport({
        employeeName: employee.name,
        employeeId: employee.id,
        role: employee.position,
        department: employee.department,
        attendanceRecord: '95% attendance over the last quarter.',
        performanceReview: 'Exceeded targets in Q2. Shows great initiative and teamwork.',
        achievements: 'Lead on Project Phoenix, resulting in a 15% efficiency gain.',
      });
      setReport(result.report);
    } catch (e) {
      console.error(e);
      setError('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-full">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl font-headline">AI Performance Report</CardTitle>
              <CardDescription>
                Generate a personalized performance report with constructive feedback and areas for improvement.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!report && !loading && (
             <div className="flex flex-col items-center justify-center gap-4 text-center p-8 min-h-[200px] bg-muted/30 rounded-lg border-2 border-dashed">
                <Bot className="h-10 w-10 text-muted-foreground" />
                <p className="text-muted-foreground">Your AI-generated report is just a click away.</p>
                <Button onClick={handleGenerateReport}>Generate My Report</Button>
            </div>
          )}
           {loading && (
            <div className="flex flex-col items-center justify-center gap-4 p-8 min-h-[200px]">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Our AI is analyzing your performance data...</p>
            </div>
          )}
          {report && (
            <div className="prose dark:prose-invert max-w-none p-6 bg-muted/50 rounded-md font-serif">
                <h2 className="font-headline">Your Performance Summary</h2>
                {report.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
          )}
          {error && <p className="text-destructive text-sm mt-4 text-center">{error}</p>}
        </CardContent>
        {report && (
          <CardFooter className="border-t pt-6">
            <Button className="ml-auto">
              <Download className="mr-2 h-4 w-4" />
              Download as PDF
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
