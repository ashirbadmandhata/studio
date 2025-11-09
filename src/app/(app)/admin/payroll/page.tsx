
"use client"
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";
import { Payroll, User } from "@/lib/types";
import { getColumns } from "./components/columns";

export default function PayrollPage() {
  const firestore = useFirestore();
  
  const payrollQuery = useMemoFirebase(() => collection(firestore, 'payrolls'), [firestore]);
  const { data: payrolls } = useCollection<Payroll>(payrollQuery);
  
  const usersQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);
  const { data: users } = useCollection<User>(usersQuery);

  const handleRunPayroll = async (payrollData: Omit<Payroll, 'id'>) => {
    try {
      const userPayrollCollection = collection(firestore, 'users', payrollData.userId, 'payrolls');
      await addDoc(userPayrollCollection, payrollData);
      // Also add to the top-level payrolls collection for admin queries
      await addDoc(collection(firestore, 'payrolls'), payrollData);
    } catch (error) {
      console.error("Error running payroll:", error);
    }
  };

  const columns = getColumns();

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Payroll Management</h1>
      <DataTable 
        columns={columns} 
        data={payrolls || []}
        users={users || []}
        onRunPayroll={handleRunPayroll}
      />
    </div>
  );
}
