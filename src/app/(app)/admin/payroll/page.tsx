
"use client"
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";
import { Payroll } from "@/lib/types";
import { getColumns } from "./components/columns";

export default function PayrollPage() {
  const firestore = useFirestore();
  
  const payrollQuery = useMemoFirebase(() => collection(firestore, 'payrolls'), [firestore]);
  const { data: payrolls } = useCollection<Payroll>(payrollQuery);
  
  const usersQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);
  const { data: users } = useCollection(usersQuery);

  const handleRunPayroll = async (payrollData: Omit<Payroll, 'id'>) => {
    try {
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
